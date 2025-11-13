/**
 * Chatbot Helpdesk Integration Routes
 * Provides voice-activated ticket creation and helpdesk features through chatbot
 */

import express from "express";
import {
  autoCategorizeIssue,
  extractTicketEntities,
  createTicketFromChatbot,
  getConversationState,
  updateConversationState,
  clearConversationState,
  getUserTickets,
  getTicketById,
  findSimilarTickets,
  getTicketAnalytics,
  performTicketAction,
  HELPDESK_CATEGORIES,
  REGIONS,
  LOCATION_LEVELS,
  PRIORITY_LEVELS
} from "../../services/chatbot-helpdesk-service";
import { z } from "zod";

const router = express.Router();

// POST /api/chatbot/helpdesk/start-ticket - Start voice ticket creation
router.post("/start-ticket", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { initialMessage } = req.body;

    // Initialize conversation state
    updateConversationState(req.session.userId, {
      step: 1,
      collectedData: {},
      createdAt: new Date()
    });

    // Try to extract entities from initial message
    let extracted = {};
    if (initialMessage) {
      const extraction = await extractTicketEntities(initialMessage, {});
      extracted = extraction.extracted;
    }

    // Auto-categorize if description is provided
    let autoCategorization = null;
    if (extracted && 'description' in extracted && extracted.description) {
      autoCategorization = await autoCategorizeIssue(extracted.description as string);
    }

    // Update state with extracted data
    if (Object.keys(extracted).length > 0) {
      const state = getConversationState(req.session.userId);
      if (state) {
        updateConversationState(req.session.userId, {
          collectedData: { ...state.collectedData, ...extracted }
        });
      }
    }

    res.json({
      success: true,
      message: "Ticket creation started. I'll help you create a support ticket step by step.",
      conversationId: req.session.userId,
      extracted,
      autoCategorization,
      nextStep: "Please describe the issue you're experiencing in detail."
    });
  } catch (error) {
    console.error("Start ticket error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to start ticket creation" 
    });
  }
});

// POST /api/chatbot/helpdesk/process-message - Process user message during ticket creation
router.post("/process-message", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { message } = req.body;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, message: "Message is required" });
    }

    // Get conversation state
    const state = getConversationState(req.session.userId);
    
    if (!state) {
      return res.status(400).json({ 
        success: false, 
        message: "No active ticket creation session. Please start a new ticket." 
      });
    }

    // Extract entities from message
    const extraction = await extractTicketEntities(message, state.collectedData);
    
    // Merge extracted data
    const updatedData = { ...state.collectedData, ...extraction.extracted };
    updateConversationState(req.session.userId, {
      collectedData: updatedData
    });

    // Auto-categorize if we have description but no category yet
    let autoCategorization = null;
    if (updatedData.description && !updatedData.category) {
      autoCategorization = await autoCategorizeIssue(updatedData.description);
      
      // Apply auto-categorization if confidence is high
      if (autoCategorization.confidence > 0.6) {
        updatedData.category = autoCategorization.category;
        updatedData.specific_issue = autoCategorization.specific_issue;
        updatedData.priority = autoCategorization.priority;
        
        updateConversationState(req.session.userId, {
          collectedData: updatedData
        });
      }
    }

    // Determine what's missing
    const required = ["title", "category", "specific_issue", "description", "level", "region", "contact_name", "contact_email"];
    const missing = required.filter(field => !updatedData[field as keyof typeof updatedData]);

    // Check level-specific requirements
    const level = updatedData.level;
    if (level && ["Scheme", "Village", "ESR"].includes(level)) {
      if (!updatedData.scheme_id) missing.push("scheme_id");
      if (!updatedData.scheme_name) missing.push("scheme_name");
    }
    if (level && ["Village", "ESR"].includes(level)) {
      if (!updatedData.village_name) missing.push("village_name");
    }
    if (level === "ESR") {
      if (!updatedData.esr_name) missing.push("esr_name");
    }

    res.json({
      success: true,
      collectedData: updatedData,
      extracted: extraction.extracted,
      autoCategorization,
      missing,
      isComplete: missing.length === 0,
      nextStep: missing.length > 0 ? `Please provide: ${missing[0]}` : "All information collected. Ready to create ticket."
    });
  } catch (error) {
    console.error("Process message error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to process message" 
    });
  }
});

// POST /api/chatbot/helpdesk/create-ticket - Create ticket from collected data
router.post("/create-ticket", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { ticketData } = req.body;
    
    // Get conversation state or use provided data
    let dataToUse = ticketData;
    if (!dataToUse) {
      const state = getConversationState(req.session.userId);
      if (!state) {
        return res.status(400).json({ 
          success: false, 
          message: "No ticket data provided and no active session found" 
        });
      }
      dataToUse = state.collectedData;
    }

    // Create ticket
    const result = await createTicketFromChatbot(dataToUse, req.session.userId);
    
    if (result.success) {
      // Clear conversation state
      clearConversationState(req.session.userId);
    }

    res.json(result);
  } catch (error) {
    console.error("Create ticket error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to create ticket" 
    });
  }
});

// POST /api/chatbot/helpdesk/cancel-ticket - Cancel ticket creation
router.post("/cancel-ticket", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    clearConversationState(req.session.userId);

    res.json({
      success: true,
      message: "Ticket creation cancelled"
    });
  } catch (error) {
    console.error("Cancel ticket error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to cancel ticket" 
    });
  }
});

// GET /api/chatbot/helpdesk/my-tickets - Get user's tickets
router.get("/my-tickets", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { status, category, region, limit } = req.query;

    const tickets = await getUserTickets(req.session.userId, {
      status: status as string,
      category: category as string,
      region: region as string,
      limit: limit ? parseInt(limit as string) : undefined
    });

    res.json({
      success: true,
      tickets,
      count: tickets.length
    });
  } catch (error) {
    console.error("Get tickets error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to get tickets" 
    });
  }
});

// GET /api/chatbot/helpdesk/ticket/:id - Get ticket by ID
router.get("/ticket/:id", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { id } = req.params;
    const ticket = await getTicketById(id, req.session.userId);

    if (!ticket) {
      return res.status(404).json({ 
        success: false, 
        message: "Ticket not found" 
      });
    }

    res.json({
      success: true,
      ticket
    });
  } catch (error) {
    console.error("Get ticket error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to get ticket" 
    });
  }
});

// POST /api/chatbot/helpdesk/similar-tickets - Find similar tickets
router.post("/similar-tickets", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { description, limit } = req.body;

    if (!description) {
      return res.status(400).json({ 
        success: false, 
        message: "Description is required" 
      });
    }

    const similarTickets = await findSimilarTickets(
      description,
      req.session.userId,
      limit || 5
    );

    res.json({
      success: true,
      similarTickets,
      count: similarTickets.length
    });
  } catch (error) {
    console.error("Similar tickets error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to find similar tickets" 
    });
  }
});

// GET /api/chatbot/helpdesk/analytics - Get ticket analytics
router.get("/analytics", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const analytics = await getTicketAnalytics(req.session.userId);

    res.json({
      success: true,
      analytics
    });
  } catch (error) {
    console.error("Analytics error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to get analytics" 
    });
  }
});

// POST /api/chatbot/helpdesk/ticket-action - Perform action on ticket
router.post("/ticket-action", async (req, res) => {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    const { ticketId, action, data } = req.body;

    if (!ticketId || !action) {
      return res.status(400).json({ 
        success: false, 
        message: "Ticket ID and action are required" 
      });
    }

    const result = await performTicketAction(
      ticketId,
      req.session.userId,
      action,
      data || {}
    );

    res.json(result);
  } catch (error) {
    console.error("Ticket action error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to perform action" 
    });
  }
});

// GET /api/chatbot/helpdesk/options - Get available options for ticket fields
router.get("/options", async (req, res) => {
  try {
    res.json({
      success: true,
      options: {
        categories: HELPDESK_CATEGORIES,
        regions: REGIONS,
        levels: LOCATION_LEVELS,
        priorities: PRIORITY_LEVELS
      }
    });
  } catch (error) {
    console.error("Get options error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to get options" 
    });
  }
});

// POST /api/chatbot/helpdesk/auto-categorize - Auto-categorize issue
router.post("/auto-categorize", async (req, res) => {
  try {
    const { description } = req.body;

    if (!description) {
      return res.status(400).json({ 
        success: false, 
        message: "Description is required" 
      });
    }

    const categorization = await autoCategorizeIssue(description);

    res.json({
      success: true,
      categorization
    });
  } catch (error) {
    console.error("Auto-categorize error:", error);
    res.status(500).json({ 
      success: false, 
      message: error instanceof Error ? error.message : "Failed to auto-categorize" 
    });
  }
});

export default router;
