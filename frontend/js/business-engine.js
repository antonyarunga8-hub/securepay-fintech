/**
 * SecurePay - Business Financial Suite Engine
 * Manages invoice creation, digital PDF rendering preview, payroll bulk payouts, and accounting exports.
 */

const BusinessEngine = (() => {
  const getInvoices = () => {
    return JSON.parse(localStorage.getItem('sp_business_invoices') || 'null') || [
      {
        id: 'INV-2026-001',
        client: 'Acme Corp Kenya',
        email: 'billing@acmecorp.co.ke',
        amount: 145000,
        currency: 'KES',
        date: '2026-07-28',
        dueDate: '2026-08-15',
        status: 'PAID',
        items: [{ desc: 'Enterprise Security Audit', qty: 1, rate: 145000 }]
      },
      {
        id: 'INV-2026-002',
        client: 'Nexus Digital Tech',
        email: 'finance@nexusdigital.io',
        amount: 82000,
        currency: 'KES',
        date: '2026-08-01',
        dueDate: '2026-08-20',
        status: 'PENDING',
        items: [{ desc: 'API Integration Consulting', qty: 10, rate: 8200 }]
      }
    ];
  };

  const saveInvoice = (invoice) => {
    const invoices = getInvoices();
    invoices.unshift(invoice);
    localStorage.setItem('sp_business_invoices', JSON.stringify(invoices));
    return invoices;
  };

  const getEmployees = () => {
    return [
      { id: 'EMP-01', name: 'John Kamau', role: 'Lead Developer', salary: 180000, account: '0712345678', status: 'Ready' },
      { id: 'EMP-02', name: 'Sarah Ochieng', role: 'UX Specialist', salary: 150000, account: '0722998877', status: 'Ready' },
      { id: 'EMP-03', name: 'David Mwangi', role: 'Cybersecurity Analyst', salary: 195000, account: '0733112233', status: 'Ready' }
    ];
  };

  const exportAccountingCSV = (type = 'quickbooks') => {
    const invoices = getInvoices();
    let csvContent = "data:text/csv;charset=utf-8,";
    if (type === 'quickbooks') {
      csvContent += "InvoiceNo,Customer,Amount,Currency,Date,DueDate,Status\n";
      invoices.forEach(i => {
        csvContent += `${i.id},"${i.client}",${i.amount},${i.currency},${i.date},${i.dueDate},${i.status}\n`;
      });
    } else {
      csvContent += "ID,Contact,Total,Currency,IssueDate,DueDate,Status\n";
      invoices.forEach(i => {
        csvContent += `${i.id},"${i.client}",${i.amount},${i.currency},${i.date},${i.dueDate},${i.status}\n`;
      });
    }
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `SecurePay_${type}_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return {
    getInvoices,
    saveInvoice,
    getEmployees,
    exportAccountingCSV
  };
})();
