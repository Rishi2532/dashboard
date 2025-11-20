# Maharashtra Water Infrastructure Management Platform

## Overview

A comprehensive platform for managing water infrastructure in Maharashtra, providing intelligent insights into regional water projects. It features real-time water consumption tracking, multi-block scheme management, and AI-powered chatbot assistance. The platform aims to enhance efficiency and decision-making in regional water management through data analysis and advanced monitoring capabilities.

## Recent Changes

### November 20, 2025
- **Water Consumption Historical Data Export System FIXES**: Fixed critical bugs preventing historical data downloads and improved date range handling:
  - **Date Format Conversion Bug**: Fixed query mismatch where dates stored as "DD-MMM" format (e.g., "16-Nov") were not matching ISO format "YYYY-MM-DD" date range filters. Now uses `TO_DATE()` conversion to properly compare dates
  - **UI Error Message Bug**: Removed duplicate error toast that appeared even after successfully counting records, which was confusing users - no more red error cards after green success messages
  - **Filename Extension Bug**: Fixed Excel file downloads having incorrect `.xlsx_` extension (trailing underscore) - now properly parses `Content-Disposition` header to extract clean `.xlsx` filenames
  - **Dynamic Date Range Support**: Users can now select different date ranges multiple times, with each selection properly updating the count and downloading fresh data for that range
  - **Database Trigger Verified**: Confirmed automatic population of `water_consumption_history` table via PostgreSQL trigger when CSV data is imported into `water_consumption` table - 15,344+ historical records successfully created from 2,192 main records (7x expansion for 7-day rolling data)
  - **Multi-Upload Data Preservation**: Confirmed that multiple CSV uploads on different days are ALL stored permanently with unique `upload_batch_id` timestamps - no data is ever overwritten or lost
  - **Excel Multi-Date Export Verified**: Excel exports contain ALL dates in the selected range (e.g., 7 dates from Nov 12-18, each with 2,192 ESR records) - users should see 15,344 rows for the full date range
- **Water Consumption Historical Data Export System** (Initial Implementation): Comprehensive historical data export functionality for water consumption:
  - **Backend Infrastructure**: Created `/api/water-consumption/historical` endpoint for querying historical data with date range filtering and `/api/water-consumption/download/water-consumption-history` for Excel export
  - **Database Schema**: Added `water_consumption_history` table with complete ESR-level tracking (region, circle, division, sub-division, block, scheme details, village, ESR name, water consumption, flow rate, capacity)
  - **One-Click Export**: Frontend UI on water consumption page provides one-click historical data download with date range selection (start date, end date, optional region filter)
  - **Excel Export Format**: Generates formatted Excel files with 15 columns including all location hierarchy, consumption metrics, and upload tracking data
  - **Design Consistency**: Frontend UI follows exact same pattern as LPCD historical export with matching styling, user flow, and feedback messages

### November 17, 2025
- **Comprehensive Equipment Count Query Support**: Enhanced chatbot to support ALL location types (region/scheme/village) for chlorine analyzers and pressure transmitters:
  - **Chlorine Analyzers Enhancement**: Added scheme and village query support to chlorine analyzer counts (previously only supported regions). Users can now query "chlorine analyzers in Bidgaon Tarodi WSS" (scheme) or "chlorine analyzers in Bidgaon village" (village)
  - **Pressure Transmitters Feature**: Implemented complete pressure transmitter count handler supporting region, scheme, AND village queries (this was a completely new feature). Users can now query "pressure transmitters in Nagpur" (region), "pressure transmitters in Bidgaon Tarodi WSS" (scheme), or "pressure transmitters in Bidgaon village" (village)
  - **Consistent Implementation Pattern**: Both handlers follow identical logic with location type detection priority (scheme → village → region → total) to avoid misclassification
  - **Backend API Integration**: Both handlers properly utilize existing backend endpoints `/api/category-data/chlorine-count/:identifier?type=region|scheme|village` and `/api/category-data/pressure-count/:identifier?type=region|scheme|village`
  - **Natural Language Support**: Extracts scheme identifiers via WSS/RRWSS/RWS patterns or numeric IDs (6+ digits), village names via multiple patterns, and region names via case-insensitive matching
  - **Case-Insensitive Matching**: All keyword and location matching uses `lowerText` for reliable case-insensitive query processing

### November 16, 2025
- **Chatbot Equipment Query Enhancement**: Fixed critical bugs in equipment count queries (chlorine analyzers, pressure transmitters, flow meters, ESRs) and added combination query support:
  - **Region Filtering Support**: All equipment count routes (`/api/category-data/chlorine-count/:identifier`, `/api/category-data/pressure-count/:identifier`) now support region/scheme/village filtering (previously only worked for villages and schemes)
  - **Combination Equipment Queries**: New endpoint `/api/category-data/equipment-combination/:identifier` returns ESR, flow meter, chlorine analyzer, and pressure transmitter counts in a single request
  - **Region Name Normalization**: Implemented `normalizeRegionName()` helper function to map regional identifiers (e.g., "Nagpur", "nagpur region", "Aurangabad") to canonical database names (Amravati, Nagpur, Nashik, Pune, Konkan, Mumbai, Chhatrapati Sambhajinagar)
  - **Bug Fixes**: Resolved critical issue where region substring matching caused 404 errors and routes returned ALL regions data instead of filtering by the requested region/scheme
  - **Chatbot Support**: Users can now ask queries like "how many chlorine analyzers in Nagpur region?" or "show ESR and flow meters in Bidgaon Tarodi scheme" and get accurate filtered results

### November 14, 2025
- **Conversational AI Chatbot Enhancement**: Implemented ChatGPT-like conversational capabilities as the chatbot's final fallback system:
  - **New Endpoint**: `/api/ai/conversational-fallback` provides domain-specific, context-aware responses for queries that don't match existing keywords or database patterns
  - **Conversation Context**: Tracks rolling 8-message window (4 conversation exchanges) to maintain context across multiple turns
  - **Domain-Specific Guidance**: Acts as जलमित्र (JalMitra - Water Friend), providing water management expertise and guiding users to specific dashboard features
  - **Multilingual Support**: Responds in English, Hindi, or Marathi based on user's language selection
  - **Intelligent Fallback Pipeline**: Helpdesk → Keywords → Database queries → Widgets → Conversational AI (only when nothing else matches)
  - **User Guidance**: When users ask general questions (e.g., "what is LPCD?", "how do I check abrupt consumption?"), the chatbot explains concepts and suggests specific queries to use
  - **Seamless Integration**: All 40+ existing widgets, keywords, and data handlers continue to work exactly as before - conversational AI only activates for unhandled queries
  - **Example interactions**: "i have found abrupt data what to do?" → Helpful guidance with actionable options | "what is LPCD?" → Explains concept and suggests queries | "show abrupt water consumption in nagpur" → Triggers existing widget (not conversational)

### November 11, 2025
- **PDF Report Routing Fix**: Fixed critical chatbot routing issue where PDF report requests were incorrectly sent to SQL query generator instead of PDF generation endpoint:
  - Implemented early PDF intent detection with `detectPdfReportIntent()` function that checks for explicit PDF keywords ('pdf', 'smart report', 'download report') before any other query interpretation
  - Added `resolveSchemeIdentifier()` helper that normalizes scheme IDs (numeric cleanup) and resolves scheme names via `/api/smart-reports/search` endpoint
  - PDF detection happens at PRIORITY -3 (before correlation analysis, advanced queries, and enhanced interpretation) to short-circuit directly to smart report generation
  - Added fallback logic that prevents API errors when scheme resolution fails - falls back to normal analytical handlers instead of breaking
  - Refined keyword matching to prevent hijacking general analytical queries (e.g., "generate report on chlorine analyzers" now correctly routes to analytical handlers)
  - Both numeric scheme IDs and full scheme names now work correctly for PDF generation (e.g., "pdf report of 20003791" or "smart report for Bidgaon Tarodi wss")

### October 10, 2025
- **Historical Export Optimization**: Fixed critical crash issue in village LPCD historical export functionality:
  - Reduced record limit from 100,000 to 50,000 records to prevent memory exhaustion during Excel pivot table creation
  - Added pre-query record counting to warn users about large datasets (warnings at 30k+ and 50k+ records)
  - Improved error handling to check filtered results instead of total query results
  - Added warning when dataset truncation occurs, advising users to narrow filters (region, date range, etc.)
  - Export endpoint now handles large datasets gracefully without crashes
- **Database Schema Fix**: Created missing `scheme_lpcd_data_history` table that was defined in schema but not in database
  - Table stores aggregated scheme-level historical data (automatically populated during CSV/Excel imports)
  - Added proper numeric precision (15,2) for water_value to handle large aggregated values
  - Automatic insertion mechanism confirmed working at lines 1274-1318 in water-scheme-routes.ts

### October 9, 2025
- **Advanced Query Capabilities**: Implemented comprehensive advanced query system with three powerful new features:
  - **Multi-Condition Queries (AND/OR Logic)**: Chatbot can now handle complex queries like "Show villages with low chlorine AND high pressure in Pune" or "ESRs with optimal chlorine OR optimal pressure"
  - **Correlation Analysis**: Analyze relationships between metrics with queries like "Is there a relationship between pressure and LPCD?" or "Does chlorine level impact water consumption?" - includes statistical correlation coefficients and visual interpretation
  - **Natural Language SQL**: Fallback system converts any complex question into SQL queries automatically, allowing unlimited query flexibility for custom data analysis
  - All existing chatbot functionality preserved - all 40+ existing widgets and keywords continue to work exactly as before
  - New backend routes: `/api/ai/advanced-query`, `/api/ai/correlation-analysis`, enhanced `/api/ai/text-to-sql`
  - New widgets: AdvancedQueryWidget, CorrelationAnalysisWidget, NaturalLanguageSQLWidget

### October 8, 2025
- **Reliable Water Consumption Widget**: Implemented new chatbot widget that identifies villages with reliable water management (ESR consumption ≤200% capacity AND village LPCD >100). Features include:
  - Backend API route (`/api/category-data/reliable-water-consumption`) with JOIN logic between `water_consumption` and `water_scheme_data` tables
  - Widget displays ESR-level data with 7-day water consumption and LPCD values with actual dates
  - Excel export with complete 7-day data showing water consumption, consumption percentage, and LPCD for each ESR
  - Chatbot integration with keywords: "reliable water consumption", "villages with reliable water", "good water management", "reliable consumption"
  - OpenAI intent: `RELIABLE_WATER_CONSUMPTION` for natural language queries
- **Historical Data Query Bug Fix**: Fixed critical bug where chatbot historical queries were accessing rolling 7-day snapshot tables instead of permanent history tables. All three endpoints (`/api/history/water`, `/api/history/chlorine`, `/api/history/pressure`) now correctly query `water_scheme_data_history`, `chlorine_history`, and `pressure_history` tables with proper date filtering. This enables the chatbot to successfully retrieve historical data for any date stored in the history tables.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### UI/UX Decisions
- **UI Framework**: Shadcn/ui components with Tailwind CSS.
- **Charts & Visualization**: Custom interactive maps, LPCD filter cards, heatmaps, and circle packing.
- **Color Schemes**: Green, yellow, orange, and red for status indicators and data categorization.
- **Design Approach**: Clear, intuitive dashboards with interactive elements and export capabilities.

### Technical Implementations
- **Frontend**: React 18 with TypeScript (Vite), TanStack Query for state management, and React Hook Form with Zod for forms.
- **Backend**: Node.js with Express.js (TypeScript), RESTful API, Excel/CSV imports (XLSX library), and Express sessions for authentication.
- **Database**: PostgreSQL with Drizzle ORM, comprehensive data models for regions, schemes, villages (including ESR counts and completion status), users, population, and chlorine data.
- **AI Integration**: OpenAI-powered conversational interface for multi-language data queries.
- **Data Import System**: Advanced CSV import with automatic column mapping, intelligent date format parsing, and error handling for water consumption data (29 columns).
- **Authentication**: User authentication with role-based access control and session management.

### Feature Specifications
- **Regional Management**: Summaries and statistics for water infrastructure across regions.
- **Scheme Tracking**: Detailed monitoring of water scheme statuses and completion.
- **Water Consumption**: Village-level ESR consumption tracking in Lakh Liters (LL) with percentage-based capacity analysis and automatic 29-column CSV import.
- **Population Tracking**: Storage and analysis of historical population data.
- **Water Quality**: Tracking of chlorine levels and water quality.
- **Interactive Dashboards**: Comprehensive dashboards for regional overviews, scheme monitoring, LPCD analysis, and geospatial visualization.
- **Data Export**: Export capabilities for various data formats.
- **Communication Status**: Monitoring of communication status for ESR locations, including real-time sensor connectivity.
- **Helpdesk System**: Enhanced helpdesk with status cards, region tracking, email notifications, admin resolution, ticket reopening, and a dashboard URL field for context.

## External Dependencies

- **Database**: PostgreSQL
- **Cloud Database Hosting**: Neon Database
- **AI/NLP**: OpenAI API
- **Translation**: Google Translate
- **Runtime**: Node.js 20+
- **Package Manager**: npm