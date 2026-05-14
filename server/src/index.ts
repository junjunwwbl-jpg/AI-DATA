import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/reports', async (req, res) => {
  try {
    const reports = await prisma.report.findMany({
      include: {
        metrics: true,
        fieldMappings: true,
      },
      orderBy: { updatedAt: 'desc' },
    });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

app.get('/api/reports/:id', async (req, res) => {
  try {
    const report = await prisma.report.findUnique({
      where: { id: req.params.id },
      include: {
        metrics: true,
        fieldMappings: true,
      },
    });
    if (!report) {
      return res.status(404).json({ error: 'Report not found' });
    }
    res.json(report);
  } catch (error) {
    console.error('Error fetching report:', error);
    res.status(500).json({ error: 'Failed to fetch report' });
  }
});

app.post('/api/reports', async (req, res) => {
  try {
    const report = await prisma.report.create({
      data: req.body,
    });
    res.status(201).json(report);
  } catch (error) {
    console.error('Error creating report:', error);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

app.patch('/api/reports/:id', async (req, res) => {
  try {
    const report = await prisma.report.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(report);
  } catch (error) {
    console.error('Error updating report:', error);
    res.status(500).json({ error: 'Failed to update report' });
  }
});

app.get('/api/metrics', async (req, res) => {
  try {
    const metrics = await prisma.metric.findMany({
      orderBy: { code: 'asc' },
    });
    res.json(metrics);
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

app.get('/api/metrics/:id', async (req, res) => {
  try {
    const metric = await prisma.metric.findUnique({
      where: { id: req.params.id },
    });
    if (!metric) {
      return res.status(404).json({ error: 'Metric not found' });
    }
    res.json(metric);
  } catch (error) {
    console.error('Error fetching metric:', error);
    res.status(500).json({ error: 'Failed to fetch metric' });
  }
});

app.patch('/api/metrics/:id', async (req, res) => {
  try {
    const metric = await prisma.metric.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(metric);
  } catch (error) {
    console.error('Error updating metric:', error);
    res.status(500).json({ error: 'Failed to update metric' });
  }
});

app.post('/api/metrics', async (req, res) => {
  try {
    const metric = await prisma.metric.create({
      data: req.body,
    });
    res.status(201).json(metric);
  } catch (error) {
    console.error('Error creating metric:', error);
    res.status(500).json({ error: 'Failed to create metric' });
  }
});

app.get('/api/mappings', async (req, res) => {
  try {
    const mappings = await prisma.fieldMapping.findMany({
      orderBy: { sourceField: 'asc' },
    });
    res.json(mappings);
  } catch (error) {
    console.error('Error fetching mappings:', error);
    res.status(500).json({ error: 'Failed to fetch mappings' });
  }
});

app.patch('/api/mappings/:id', async (req, res) => {
  try {
    const mapping = await prisma.fieldMapping.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(mapping);
  } catch (error) {
    console.error('Error updating mapping:', error);
    res.status(500).json({ error: 'Failed to update mapping' });
  }
});

app.post('/api/mappings', async (req, res) => {
  try {
    const mapping = await prisma.fieldMapping.create({
      data: req.body,
    });
    res.status(201).json(mapping);
  } catch (error) {
    console.error('Error creating mapping:', error);
    res.status(500).json({ error: 'Failed to create mapping' });
  }
});

app.get('/api/chat/:sessionId', async (req, res) => {
  try {
    const messages = await prisma.chatMessage.findMany({
      where: { sessionId: req.params.sessionId },
      orderBy: { createdAt: 'asc' },
    });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const message = await prisma.chatMessage.create({
      data: req.body,
    });
    res.status(201).json(message);
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ error: 'Failed to save message' });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});