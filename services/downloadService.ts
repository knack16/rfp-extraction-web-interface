
import { AnalysisResult } from '../types';

declare const jspdf: any;

const triggerDownload = (blob: Blob, fileName: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

export const downloadAsJson = (data: AnalysisResult, fileName: string) => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    triggerDownload(blob, `${fileName}_analysis.json`);
};

const convertJsonToCsv = (data: AnalysisResult): string => {
    const headers = [
        'bid_submission_date', 'pre_bid_meeting_date', 'emd_value_in_inr', 'bid_value_in_inr',
        'brief_scope_of_work', 'security_scope_of_work', 'deployment_model', 'manpower_expectation',
        'compliance_requirement', 'audit_certifications', 'sla_and_penalties', 'payment_terms'
    ];

    const escapeCsvCell = (cellData: any): string => {
        if (cellData == null) return '';
        const stringData = String(cellData);
        if (stringData.includes('"') || stringData.includes(',') || stringData.includes('\n')) {
            return `"${stringData.replace(/"/g, '""')}"`;
        }
        return stringData;
    };
    
    const row = [
        data.general_info.bid_submission_date,
        data.general_info.pre_bid_meeting_date,
        data.general_info.emd_value_in_inr,
        data.general_info.bid_value_in_inr,
        data.brief_scope_of_work,
        data.security_scope_of_work,
        data.deployment_model,
        data.manpower_expectation,
        data.compliance_requirement.join('; '),
        data.audit_certifications.join('; '),
        data.sla_and_penalties,
        data.payment_terms
    ].map(escapeCsvCell);

    return [headers.join(','), row.join(',')].join('\n');
};

export const downloadAsCsv = (data: AnalysisResult, fileName:string) => {
    const csvString = convertJsonToCsv(data);
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    triggerDownload(blob, `${fileName}_analysis.csv`);
};

export const downloadAsPdf = (data: AnalysisResult, fileName: string) => {
    const { jsPDF } = jspdf;
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('RFP Analysis Report', 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Source File: ${fileName}.`, 14, 30);

    const tableData = [
        ['Bid Submission Date', data.general_info.bid_submission_date || 'N/A'],
        ['Pre-Bid Meeting Date', data.general_info.pre_bid_meeting_date || 'N/A'],
        ['EMD Value (INR)', data.general_info.emd_value_in_inr?.toLocaleString('en-IN') || 'N/A'],
        ['Estimated Bid Value (INR)', data.general_info.bid_value_in_inr?.toLocaleString('en-IN') || 'N/A'],
        ['Deployment Model', data.deployment_model || 'N/A'],
    ];

    doc.autoTable({
        startY: 40,
        head: [['Key Information', 'Details']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [41, 128, 185] },
    });
    
    let lastY = doc.autoTable.previous.finalY;

    const addSection = (title: string, content: string | string[]) => {
        doc.setFontSize(14);
        doc.setTextColor(40);
        doc.text(title, 14, lastY + 15);
        doc.setFontSize(10);
        doc.setTextColor(100);
        
        const textContent = Array.isArray(content) 
            ? content.map(item => `- ${item}`).join('\n')
            : content;
            
        const splitText = doc.splitTextToSize(textContent || 'Not specified in the document.', 180);
        doc.text(splitText, 14, lastY + 22);
        lastY = doc.autoTable.previous.finalY > lastY ? doc.autoTable.previous.finalY : lastY + 22 + (splitText.length * 5);
        if (lastY > 250) { // check for page break
            doc.addPage();
            lastY = 20;
        }
    };
    
    addSection('Brief Scope of Work', data.brief_scope_of_work);
    addSection('Security Scope of Work', data.security_scope_of_work);
    addSection('Manpower Expectation', data.manpower_expectation);
    addSection('Compliance Requirements', data.compliance_requirement);
    addSection('Audit & Certifications', data.audit_certifications);
    addSection('SLA & Penalties', data.sla_and_penalties);
    addSection('Payment Terms', data.payment_terms);

    doc.save(`${fileName}_analysis.pdf`);
};
