import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Download, Eye, FileText, Clock, CheckCircle, AlertCircle, Calendar } from 'lucide-react';

const ReportsPage = () => {
  const reports = [
    {
      id: 'RPT-2024-001',
      name: 'Q3 2024 Global Compliance Audit',
      type: 'Quarterly Audit',
      status: 'completed',
      date: '2024-10-15',
      regions: ['EU', 'US', 'UK', 'India'],
      size: '2.4 MB'
    },
    {
      id: 'RPT-2024-002',
      name: 'GDPR Compliance Assessment',
      type: 'Regulatory Review',
      status: 'completed',
      date: '2024-10-10',
      regions: ['EU'],
      size: '1.8 MB'
    },
    {
      id: 'RPT-2024-003',
      name: 'AML Transaction Monitoring Report',
      type: 'Monthly Report',
      status: 'processing',
      date: '2024-10-18',
      regions: ['Global'],
      size: '3.1 MB'
    },
    {
      id: 'RPT-2024-004',
      name: 'KYC Verification Audit Trail',
      type: 'Audit Trail',
      status: 'completed',
      date: '2024-10-05',
      regions: ['India', 'Singapore'],
      size: '4.2 MB'
    },
    {
      id: 'RPT-2024-005',
      name: 'Data Privacy Impact Assessment',
      type: 'DPIA Report',
      status: 'completed',
      date: '2024-09-28',
      regions: ['EU', 'UK'],
      size: '1.5 MB'
    },
    {
      id: 'RPT-2024-006',
      name: 'Payment Services Compliance Review',
      type: 'Regulatory Review',
      status: 'failed',
      date: '2024-10-12',
      regions: ['US', 'UK'],
      size: '2.1 MB'
    }
  ];

  const auditTimeline = [
    { date: '2024-10-15', event: 'Q3 Audit Report Generated', type: 'success' },
    { date: '2024-10-10', event: 'GDPR Assessment Completed', type: 'success' },
    { date: '2024-10-05', event: 'KYC Audit Trail Created', type: 'success' },
    { date: '2024-09-28', event: 'DPIA Report Finalized', type: 'success' },
    { date: '2024-09-15', event: 'Q2 Audit Report Generated', type: 'success' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300">Completed</Badge>;
      case 'processing':
        return <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300">Processing</Badge>;
      case 'failed':
        return <Badge className="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">Failed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl text-slate-900 dark:text-white">Analytics & Reports</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Audit-ready compliance reports and documentation
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-indigo-600 to-teal-500">
          <FileText className="h-4 w-4" />
          Generate New Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Total Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-slate-900 dark:text-white">24</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">This year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-green-600">20</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">83% success rate</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-yellow-600">3</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Processing now</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-slate-600 dark:text-slate-400">Avg. Generation Time</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl text-slate-900 dark:text-white">4.2m</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Minutes</p>
          </CardContent>
        </Card>
      </div>

      {/* Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>Download and manage compliance documentation</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Regions</TableHead>
                <TableHead>Size</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-mono text-sm">{report.id}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-400" />
                      {report.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{report.type}</Badge>
                  </TableCell>
                  <TableCell>{getStatusBadge(report.status)}</TableCell>
                  <TableCell className="text-sm text-slate-600">{report.date}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {report.regions.map((region, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {region}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-slate-600">{report.size}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" disabled={report.status !== 'completed'}>
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Audit Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Audit Trail Timeline</CardTitle>
            <CardDescription>Recent compliance activities and report generation</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {auditTimeline.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="h-8 w-8 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                  <div className="flex-1 pb-4 border-b border-slate-200 dark:border-slate-700 last:border-0">
                    <p className="text-sm text-slate-900 dark:text-white">{item.event}</p>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Report Types */}
        <Card>
          <CardHeader>
            <CardTitle>Available Report Types</CardTitle>
            <CardDescription>Choose from pre-configured compliance templates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Quarterly Compliance Audit', desc: 'Comprehensive quarterly review' },
                { name: 'AML Transaction Report', desc: 'Anti-money laundering analysis' },
                { name: 'KYC Verification Summary', desc: 'Customer verification metrics' },
                { name: 'Data Privacy Assessment', desc: 'GDPR/CCPA compliance check' },
                { name: 'Regulatory Change Impact', desc: 'New regulation analysis' },
                { name: 'Custom Compliance Report', desc: 'Build your own template' }
              ].map((type, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm text-slate-900 dark:text-white">{type.name}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{type.desc}</p>
                  </div>
                  <Button size="sm" variant="ghost">
                    Generate
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ReportsPage;
