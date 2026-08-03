/**
 * SecurePay - AI Engine & Financial Insights
 * Handles spending breakdown analysis, budget optimization models, and smart automated savings rules.
 */

const AIEngine = (() => {
  // Sample data fallback for client offline/demo mode
  const sampleInsights = [
    {
      id: 'ins_1',
      title: 'High Subscription Expenses Detected',
      category: 'Warning',
      icon: '💡',
      description: 'You spent KES 8,450 on monthly recurring subscriptions (Netflix, Spotify, AWS). Switching to annual billing could save you ~15%.',
      impact: 'High Impact',
      actionText: 'Review Subscriptions'
    },
    {
      id: 'ins_2',
      title: 'Optimal Savings Window Identified',
      category: 'Opportunity',
      icon: '📈',
      description: 'Your cash flow peaks between the 25th and 5th of each month. Enabling an automated transfer of KES 5,000 on payday will build a KES 60,000 annual emergency fund.',
      impact: 'Medium Impact',
      actionText: 'Enable Auto-Save'
    },
    {
      id: 'ins_3',
      title: 'Merchant Price Anomaly',
      category: 'Fraud Prevention',
      icon: '🛡️',
      description: 'A transaction of KES 14,200 at "TechSupply Ltd" was 40% higher than your average purchase at this vendor.',
      impact: 'Security Alert',
      actionText: 'Verify Transaction'
    }
  ];

  const budgetRecommendations = [
    { category: 'Food & Dining', current: 24500, recommended: 18000, status: 'Over Budget', percent: 136 },
    { category: 'Utilities & Bills', current: 12000, recommended: 15000, status: 'Under Budget', percent: 80 },
    { category: 'Entertainment', current: 14200, recommended: 8000, status: 'Over Budget', percent: 177 },
    { category: 'Shopping', current: 9500, recommended: 10000, status: 'On Track', percent: 95 }
  ];

  function getActiveSavingsRules() {
    return JSON.parse(localStorage.getItem('sp_savings_rules') || '[]') || [
      { id: 'rule_1', name: 'Spare Change Round-Up', type: 'roundup', value: 'Nearest KES 100', active: true },
      { id: 'rule_2', name: 'Payday Salary Auto-Save', type: 'percentage', value: '10% of Inflow', active: true }
    ];
  }

  function saveRule(rule) {
    const rules = getActiveSavingsRules();
    rules.push(rule);
    localStorage.setItem('sp_savings_rules', JSON.stringify(rules));
    return rules;
  }

  return {
    getInsights: async () => sampleInsights,
    getBudgets: async () => budgetRecommendations,
    getSavingsRules: getActiveSavingsRules,
    addSavingsRule: saveRule
  };
})();
