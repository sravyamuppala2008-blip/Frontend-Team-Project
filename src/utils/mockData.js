export const generateMockReportData = async (params) => {

  await new Promise(resolve => setTimeout(resolve, 1500));

  const { type, timeframe, category } = params;
  const days = timeframe === 'week' ? 7 : timeframe === 'month' ? 30 : 90;

  const isStudentReport = type === 'students';

  const data = Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - i));

    const baseValue = isStudentReport
      ? Math.floor(Math.random() * 20) + 75 
      : Math.floor(Math.random() * 5000) + 1000;

    const secondaryValue = isStudentReport
      ? Math.floor(Math.random() * 10) + 90 
      : Math.floor(Math.random() * 3000) + 500;

    return {
      date: date.toISOString().split('T')[0],
      value: baseValue,
      secondary: secondaryValue,
      active: Math.floor(Math.random() * 100) + 20
    };
  });

  const summary = isStudentReport ? {
    primaryLabel: "Avg. Grade",
    primaryValue: (data.reduce((acc, curr) => acc + curr.value, 0) / data.length).toFixed(1) + "%",
    secondaryLabel: "Attendance Rate",
    secondaryValue: (data.reduce((acc, curr) => acc + curr.secondary, 0) / data.length).toFixed(1) + "%",
    tertiaryLabel: "Student Retention",
    tertiaryValue: "98.4%",
    growth: "+1.2%",
    trendType: "Academic Performance"
  } : {
    primaryLabel: "Total Volume",
    primaryValue: "$" + data.reduce((acc, curr) => acc + curr.value, 0).toLocaleString(),
    secondaryLabel: "Avg. Interaction",
    secondaryValue: "$" + Math.floor(data.reduce((acc, curr) => acc + curr.value, 0) / data.length).toLocaleString(),
    tertiaryLabel: "Market Share",
    tertiaryValue: "12.5%",
    growth: "+14.2%",
    trendType: "Business Metrics"
  };

  return { data, summary, category, timeframe, type };
};

export const REPORT_TYPES = [
  { id: 'sales', name: 'Sales Performance', description: 'Revenue and transaction analysis' },
  { id: 'usage', name: 'User Activity', description: 'Engagement and retention metrics' },
  { id: 'students', name: 'Student Analytics', description: 'Enrollment and grade performance' }
];

export const TIMEFRAMES = [
  { id: 'week', name: 'Last 7 Days' },
  { id: 'month', name: 'Last 30 Days' },
  { id: 'quarter', name: 'Last 90 Days' }
];
