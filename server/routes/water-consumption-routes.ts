import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { PostgresStorage } from "../storage";
import pg from "pg";
import ExcelJS from "exceljs";

const router = Router();
const storage = new PostgresStorage();

// Configure multer for CSV uploads
const upload = multer({
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === "text/csv" ||
      path.extname(file.originalname) === ".csv"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only CSV files are allowed"));
    }
  },
});

// Get all water consumption data with scheme status information
router.get("/", async (req, res) => {
  try {
    const waterConsumptionData =
      await storage.getAllWaterConsumptionWithSchemeStatus();
    res.json(waterConsumptionData);
  } catch (error) {
    console.error("Error fetching water consumption data:", error);
    res.status(500).json({
      error: "Failed to fetch water consumption data",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Get water consumption data by composite key
router.get("/:schemeId/:villageName/:esrName", async (req, res) => {
  try {
    const { schemeId, villageName, esrName } = req.params;
    const waterConsumptionData =
      await storage.getWaterConsumptionByCompositeKey(
        schemeId,
        villageName,
        esrName,
      );

    if (!waterConsumptionData) {
      return res
        .status(404)
        .json({ error: "Water consumption data not found" });
    }

    res.json(waterConsumptionData);
  } catch (error) {
    console.error("Error fetching water consumption data:", error);
    res.status(500).json({
      error: "Failed to fetch water consumption data",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Create new water consumption data
router.post("/", async (req, res) => {
  try {
    const waterConsumptionData = await storage.createWaterConsumption(req.body);
    res.status(201).json(waterConsumptionData);
  } catch (error) {
    console.error("Error creating water consumption data:", error);
    res.status(500).json({
      error: "Failed to create water consumption data",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Update water consumption data
router.put("/:schemeId/:villageName/:esrName", async (req, res) => {
  try {
    const { schemeId, villageName, esrName } = req.params;
    const waterConsumptionData = await storage.updateWaterConsumption(
      schemeId,
      villageName,
      esrName,
      req.body,
    );
    res.json(waterConsumptionData);
  } catch (error) {
    console.error("Error updating water consumption data:", error);
    res.status(500).json({
      error: "Failed to update water consumption data",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Delete water consumption data
router.delete("/:schemeId/:villageName/:esrName", async (req, res) => {
  try {
    const { schemeId, villageName, esrName } = req.params;
    await storage.deleteWaterConsumption(schemeId, villageName, esrName);
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting water consumption data:", error);
    res.status(500).json({
      error: "Failed to delete water consumption data",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Import water consumption data from CSV
router.post("/import-csv", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No CSV file uploaded" });
  }

  const csvFilePath = req.file.path;

  try {
    console.log(`Processing CSV file: ${req.file.originalname}`);

    // Read CSV file as Buffer
    const csvBuffer = fs.readFileSync(csvFilePath);

    // Extract column mappings and other parameters from request body
    const columnMappings = req.body.columnMappings
      ? JSON.parse(req.body.columnMappings)
      : {};
    const delimiter = req.body.delimiter || ",";
    const hasHeader = req.body.hasHeader === "true";

    console.log("Column mappings:", columnMappings);
    console.log("Delimiter:", delimiter);
    console.log("Has header:", hasHeader);

    // Parse and import the CSV data with column mappings
    const result = await storage.importWaterConsumptionFromCSVWithMapping(
      csvBuffer,
      columnMappings,
      delimiter,
      hasHeader,
    );

    // Clean up uploaded file
    fs.unlinkSync(csvFilePath);

    res.json({
      message: "CSV data imported successfully",
      updatedCount: result.inserted + result.updated,
      inserted: result.inserted,
      updated: result.updated,
      errors: result.errors,
    });
  } catch (error) {
    console.error("Error importing CSV:", error);

    // Clean up uploaded file in case of error
    if (fs.existsSync(csvFilePath)) {
      fs.unlinkSync(csvFilePath);
    }

    res.status(500).json({
      error: "Failed to import CSV data",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Get water consumption statistics
router.get("/stats/summary", async (req, res) => {
  try {
    const stats = await storage.getWaterConsumptionStats();
    res.json(stats);
  } catch (error) {
    console.error("Error fetching water consumption stats:", error);
    res.status(500).json({
      error: "Failed to fetch water consumption statistics",
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Get historical water consumption data with date range filtering
router.get('/historical', async (req, res) => {
  try {
    const { startDate, endDate, region, countOnly } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ 
        error: 'startDate and endDate are required parameters (format: YYYY-MM-DD)' 
      });
    }

    console.log(`📊 Historical Water Consumption query: ${startDate} to ${endDate}`);

    // Use storage's getDb() to get shared connection pool
    const db = await storage.getDb();

    try {
      // For count-only requests, just return the count
      if (countOnly === 'true') {
        let countQuery = `
          SELECT COUNT(*) as total
          FROM water_consumption_history 
          WHERE water_value IS NOT NULL
            AND TO_DATE(data_date || '-' || EXTRACT(YEAR FROM uploaded_at), 'DD-Mon-YYYY') 
                BETWEEN TO_DATE('${startDate}', 'YYYY-MM-DD') 
                AND TO_DATE('${endDate}', 'YYYY-MM-DD')
        `;

        if (region && region !== 'all') {
          countQuery += ` AND region = '${region}'`;
        }

        const countResult = await db.execute(countQuery);
        const count = parseInt(countResult.rows[0].total);
        
        console.log(`📈 Count result: ${count} records in date range`);
        
        return res.json({ count });
      }

      // Full data query with date filtering - convert DD-MMM format to proper date for comparison
      let query = `
        SELECT 
          region,
          circle,
          division,
          sub_division,
          block,
          scheme_id,
          scheme_name,
          village_name,
          esr_name,
          data_date,
          water_value,
          flow_rate_m3,
          esr_capacity,
          upload_batch_id,
          uploaded_at,
          dashboard_url
        FROM water_consumption_history 
        WHERE water_value IS NOT NULL
          AND TO_DATE(data_date || '-' || EXTRACT(YEAR FROM uploaded_at), 'DD-Mon-YYYY') 
              BETWEEN TO_DATE('${startDate}', 'YYYY-MM-DD') 
              AND TO_DATE('${endDate}', 'YYYY-MM-DD')
      `;

      // Add region filter if specified
      if (region && region !== 'all') {
        query += ` AND region = '${region}'`;
      }

      query += ' ORDER BY data_date ASC, village_name ASC, esr_name ASC';

      console.log('🔍 Executing historical Water Consumption query with date filtering...');

      const result = await db.execute(query);

      console.log(`✅ Found ${result.rows.length} historical Water Consumption records`);

      res.json(result.rows);

    } catch (error) {
      console.error('Error in historical query:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error fetching historical Water Consumption data:', error);
    res.status(500).json({ error: 'Failed to fetch historical Water Consumption data' });
  }
});

// Download historical water consumption data with date range filtering
router.get('/download/water-consumption-history', async (req, res) => {
  try {
    const { 
      startDate, 
      endDate, 
      region, 
      scheme_id, 
      village_name,
      esr_name,
      format = 'xlsx' 
    } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({ 
        error: 'startDate and endDate are required parameters (format: YYYY-MM-DD)' 
      });
    }

    console.log(`📥 Water Consumption historical export request: startDate=${startDate}, endDate=${endDate}, region=${region}`);

    // Use storage's getDb() to get shared connection pool
    const db = await storage.getDb();

    try {
      console.log(`📅 Date range: ${startDate} to ${endDate}`);

      // Build query with proper date comparison - convert DD-MMM format to proper date
      let query = `
        SELECT 
          region,
          circle,
          division,
          sub_division,
          block,
          scheme_id,
          scheme_name,
          village_name,
          esr_name,
          data_date,
          water_value,
          flow_rate_m3,
          esr_capacity,
          upload_batch_id,
          uploaded_at,
          dashboard_url
        FROM water_consumption_history 
        WHERE water_value IS NOT NULL
          AND TO_DATE(data_date || '-' || EXTRACT(YEAR FROM uploaded_at), 'DD-Mon-YYYY') 
              BETWEEN TO_DATE('${startDate}', 'YYYY-MM-DD') 
              AND TO_DATE('${endDate}', 'YYYY-MM-DD')
      `;

      // Add region filter
      if (region && region !== 'all') {
        query += ` AND region = '${region}'`;
      }

      // Add scheme filter
      if (scheme_id) {
        query += ` AND scheme_id = '${scheme_id}'`;
      }

      // Add village filter
      if (village_name) {
        query += ` AND village_name = '${village_name}'`;
      }

      // Add ESR filter
      if (esr_name) {
        query += ` AND esr_name = '${esr_name}'`;
      }

      query += ' ORDER BY data_date ASC, village_name ASC, esr_name ASC';

      console.log('🔍 Executing Water Consumption historical export query...');

      const result = await db.execute(query);

      console.log(`✅ Found ${result.rows.length} records for export`);
      
      // Debug: Log first 5 rows to see the data_date values
      console.log('🔍 Sample data_date values from query result:');
      result.rows.slice(0, Math.min(5, result.rows.length)).forEach((row: any, i: number) => {
        console.log(`  Row ${i + 1}: scheme_id=${row.scheme_id}, esr_name=${row.esr_name}, data_date="${row.data_date}"`);
      });

      // Create Excel workbook
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Water Consumption History');

      // Define columns
      worksheet.columns = [
        { header: 'Region', key: 'region', width: 15 },
        { header: 'Circle', key: 'circle', width: 15 },
        { header: 'Division', key: 'division', width: 15 },
        { header: 'Sub Division', key: 'sub_division', width: 15 },
        { header: 'Block', key: 'block', width: 15 },
        { header: 'Scheme ID', key: 'scheme_id', width: 20 },
        { header: 'Scheme Name', key: 'scheme_name', width: 30 },
        { header: 'Village Name', key: 'village_name', width: 25 },
        { header: 'ESR Name', key: 'esr_name', width: 25 },
        { header: 'Date', key: 'data_date', width: 12 },
        { header: 'Water Consumption (m³)', key: 'water_value', width: 20 },
        { header: 'Flow Rate (m³)', key: 'flow_rate_m3', width: 18 },
        { header: 'ESR Capacity (m³)', key: 'esr_capacity', width: 18 },
        { header: 'Upload Batch ID', key: 'upload_batch_id', width: 20 },
        { header: 'Uploaded At', key: 'uploaded_at', width: 20 },
      ];

      // Style header row
      worksheet.getRow(1).font = { bold: true, size: 12 };
      worksheet.getRow(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FF4472C4' },
      };
      worksheet.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };

      // Add data rows - explicitly add each row to ensure dates are properly mapped
      result.rows.forEach((row: any, index: number) => {
        const newRow = worksheet.addRow({
          region: row.region || '',
          circle: row.circle || '',
          division: row.division || '',
          sub_division: row.sub_division || '',
          block: row.block || '',
          scheme_id: row.scheme_id || '',
          scheme_name: row.scheme_name || '',
          village_name: row.village_name || '',
          esr_name: row.esr_name || '',
          data_date: row.data_date || '',
          water_value: row.water_value ? parseFloat(row.water_value).toFixed(2) : '0.00',
          flow_rate_m3: row.flow_rate_m3 ? parseFloat(row.flow_rate_m3).toFixed(2) : '',
          esr_capacity: row.esr_capacity ? parseFloat(row.esr_capacity).toFixed(2) : '',
          upload_batch_id: row.upload_batch_id || '',
          uploaded_at: row.uploaded_at ? new Date(row.uploaded_at).toLocaleString() : '',
        });
        
        // Explicitly set the date cell value to ensure it's not being overwritten
        newRow.getCell(10).value = row.data_date || '';
        
        // Debug: Log first 5 rows being added to Excel
        if (index < 5) {
          console.log(`  Excel Row ${index + 2}: data_date="${row.data_date}", cell value="${newRow.getCell(10).value}"`);
        }
      });
      
      console.log('✅ Finished adding all rows to Excel worksheet');

      // Generate filename
      const regionText = region && region !== 'all' ? String(region).replace(/ /g, '_') : 'all_regions';
      const filename = `water_consumption_history_${regionText}_${startDate}_to_${endDate}.xlsx`;

      // Set response headers
      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);

      // Write to response
      await workbook.xlsx.write(res);
      res.end();

      console.log(`📊 Successfully exported ${result.rows.length} records to ${filename}`);

    } catch (error) {
      console.error('Error in export query:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error exporting historical Water Consumption data:', error);
    res.status(500).json({ error: 'Failed to export historical Water Consumption data' });
  }
});

export default router;
