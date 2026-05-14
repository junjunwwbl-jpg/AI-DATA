import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const report = await prisma.report.create({
    data: {
      title: 'E1 Environmental Disclosures',
      framework: 'ESRS / CSRD',
      period: 'Q3 FY2024',
      status: 'in_progress',
    },
  });

  const metrics = [
    { code: 'ESRS-E1-01', name: 'Direct GHG Emissions (Scope 1)', description: 'Direct emissions from owned sources', unit: 'tCO2e', category: 'environment', value: 4250.00, dataType: 'FLOAT64', status: 'verified' },
    { code: 'ESRS-E1-02', name: 'Indirect GHG Emissions (Scope 2)', description: 'Indirect location-based emissions', unit: 'tCO2e', category: 'environment', value: 1890.50, dataType: 'FLOAT64', status: 'draft' },
    { code: 'ESRS-E1-03', name: 'Scope 3 GHG Emissions', description: 'Supply chain lifecycle emissions', unit: 'tCO2e', category: 'environment', value: 52400.00, dataType: 'FLOAT64', status: 'verified' },
    { code: 'ESRS-E1-04', name: 'Total Energy Consumption', description: 'Non-renewable source consumption', unit: 'MWh', category: 'environment', value: 420500.00, dataType: 'DECIMAL', status: 'draft' },
    { code: 'ESRS-E1-05', name: 'Renewable Energy Share', description: 'Share of total energy from renewables', unit: '%', category: 'environment', value: 68.5, dataType: 'DECIMAL', status: 'verified' },
    { code: 'ESRS-E1-06', name: 'Carbon Intensity', description: 'GHG emissions per unit revenue', unit: 'tCO2e/M€', category: 'environment', value: 45.2, dataType: 'DECIMAL', status: 'draft' },
    { code: 'ESRS-E2-01', name: 'Air Quality Emissions (NOx)', description: 'Nitrogen oxide emissions', unit: 'tonnes', category: 'environment', value: 125.80, dataType: 'FLOAT64', status: 'verified' },
    { code: 'ESRS-E2-02', name: 'Air Quality Emissions (SOx)', description: 'Sulfur oxide emissions', unit: 'tonnes', category: 'environment', value: 45.30, dataType: 'FLOAT64', status: 'draft' },
    { code: 'ESRS-E3-01', name: 'Water Withdrawal', description: 'Total water withdrawal', unit: 'm³', category: 'environment', value: 1250000.00, dataType: 'FLOAT64', status: 'verified' },
    { code: 'ESRS-E4-01', name: 'Biodiversity Land Use', description: 'Land modified for operations', unit: 'hectares', category: 'environment', value: 2500.00, dataType: 'FLOAT64', status: 'draft' },
  ];

  for (const metric of metrics) {
    await prisma.metric.create({
      data: {
        reportId: report.id,
        ...metric,
      },
    });
  }

  const fieldMappings = [
    { sourceField: '汇报年份', targetField: 'Fiscal_Year_Period', matchStatus: 'matched', confidence: 100, dataType: 'FLOAT64' },
    { sourceField: '碳强度', targetField: 'Emission Density', matchStatus: 'low_confidence', confidence: 45, dataType: 'DECIMAL' },
    { sourceField: '法人实体名称', targetField: 'Subsidiary_ID', matchStatus: 'matched', confidence: 94, dataType: 'STRING' },
    { sourceField: '地理范围', targetField: 'Geographic_Scope', matchStatus: 'unmapped', confidence: 0, dataType: 'STRING' },
    { sourceField: '数据时间戳', targetField: 'Collection_Date', matchStatus: 'matched', confidence: 100, dataType: 'DATETIME' },
    { sourceField: '公司全称', targetField: 'Legal_Entity_Name', matchStatus: 'partial', confidence: 78, dataType: 'STRING' },
  ];

  for (const mapping of fieldMappings) {
    await prisma.fieldMapping.create({
      data: {
        reportId: report.id,
        ...mapping,
      },
    });
  }

  console.log('Database seeded successfully!');
  console.log(`Created report: ${report.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });