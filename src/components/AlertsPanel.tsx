import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { AlertTriangle, AlertCircle, Info, CheckCircle, Bell, Filter, Clock } from 'lucide-react';

const AlertsPanel = () => {
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const alerts = [
    {
      id: 1,
      title: 'EU GDPR Update: New Data Breach Notification Requirements',
      description: 'The European Data Protection Board has issued new guidelines on breach notification timelines, reducing the window to 48 hours.',
      severity: 'high',
      type: 'Privacy',
      region: 'European Union',
      timestamp: '2 hours ago',
      status: 'unread'
    },
    {
      id: 2,
      title: 'India UPI Transaction Limit Increased',
      description: 'NPCI has increased the UPI transaction limit from ₹1 lakh to ₹5 lakhs for specific merchant categories.',
      severity: 'medium',
      type: 'Payments',
      region: 'India',
      timestamp: '5 hours ago',
      status: 'unread'
    },
    {
      id: 3,
      title: 'US FinCEN Issues New AML Guidelines',
      description: 'Financial Crimes Enforcement Network releases updated beneficial ownership reporting requirements for fintech companies.',
      severity: 'high',
      type: 'AML',
      region: 'United States',
      timestamp: '1 day ago',
      status: 'read'
    },
    {
      id: 4,
      title: 'Singapore MAS Updates Technology Risk Guidelines',
      description: 'Monetary Authority of Singapore introduces enhanced cybersecurity requirements for payment service providers.',
      severity: 'medium',
      type: 'Security',
      region: 'Singapore',
      timestamp: '1 day ago',
      status: 'read'
    },
    {
      id: 5,
      title: 'UK FCA Proposes Open Banking Extension',
      description: 'Financial Conduct Authority proposes extending open banking framework to include insurance and investment products.',
      severity: 'low',
      type: 'Payments',
      region: 'United Kingdom',
      timestamp: '2 days ago',
      status: 'read'
    },
    {
      id: 6,
      title: 'Suspicious Transaction Pattern Detected',
      description: 'AI system flagged unusual transaction patterns in accounts linked to high-risk jurisdictions. Immediate review recommended.',
      severity: 'high',
      type: 'Fraud',
      region: 'Global',
      timestamp: '3 hours ago',
      status: 'unread'
    },
    {
      id: 7,
      title: 'CCPA Amendment: Consumer Rights Expansion',
      description: 'California Consumer Privacy Act amendments expand right to deletion and introduce new opt-out mechanisms.',
      severity: 'medium',
      type: 'Privacy',
      region: 'United States',
      timestamp: '6 hours ago',
      status: 'unread'
    },
    {
      id: 8,
      title: 'Australia CDR Expansion to Energy Sector',
      description: 'Consumer Data Right framework extended to include energy sector data sharing requirements.',
      severity: 'low',
      type: 'Privacy',
      region: 'Australia',
      timestamp: '3 days ago',
      status: 'read'
    }
  ];

  const filteredAlerts = alerts.filter(alert => {
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesType = filterType === 'all' || alert.type === filterType;
    return matchesSeverity && matchesType;
  });

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'medium':
        return <AlertCircle className="h-5 w-5 text-yellow-600" />;
      case 'low':
        return <Info className="h-5 w-5 text-blue-600" />;
      default:
        return <Info className="h-5 w-5" />;
    }
  };

  const getSeverityBadge = (severity: string) => {
    const styles = {
      high: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-red-300 dark:border-red-700',
      medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300 border-yellow-300 dark:border-yellow-700',
      low: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border-blue-300 dark:border-blue-700'
    };
    return styles[severity as keyof typeof styles] || '';
  };

  const stats = {
    total: alerts.length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
    unread: alerts.filter(a => a.status === 'unread').length
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl text-slate-900 dark:text-white">Fraud & Privacy Alerts</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            Real-time compliance and fraud monitoring feed
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-indigo-600 to-teal-500">
          <Bell className="h-4 w-4" />
          Configure Alerts
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400">Total Alerts</p>
              <p className="text-3xl text-slate-900 dark:text-white mt-2">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-red-200 dark:border-red-900">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-red-600">High Severity</p>
              <p className="text-3xl text-red-600 mt-2">{stats.high}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-yellow-200 dark:border-yellow-900">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-yellow-600">Medium</p>
              <p className="text-3xl text-yellow-600 mt-2">{stats.medium}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-blue-200 dark:border-blue-900">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-blue-600">Low</p>
              <p className="text-3xl text-blue-600 mt-2">{stats.low}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-indigo-200 dark:border-indigo-900">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm text-indigo-600">Unread</p>
              <p className="text-3xl text-indigo-600 mt-2">{stats.unread}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <Select value={filterSeverity} onValueChange={setFilterSeverity}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Severities" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Severities</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="Privacy">Privacy</SelectItem>
                <SelectItem value="AML">AML</SelectItem>
                <SelectItem value="Payments">Payments</SelectItem>
                <SelectItem value="Security">Security</SelectItem>
                <SelectItem value="Fraud">Fraud</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex-1" />
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Alerts Feed */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <Card
            key={alert.id}
            className={`hover:shadow-lg transition-all ${
              alert.status === 'unread' ? 'border-l-4 border-l-indigo-600' : ''
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="mt-1">{getSeverityIcon(alert.severity)}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-lg">{alert.title}</CardTitle>
                      {alert.status === 'unread' && (
                        <div className="h-2 w-2 rounded-full bg-indigo-600" />
                      )}
                    </div>
                    <CardDescription className="text-sm">
                      {alert.description}
                    </CardDescription>
                    <div className="flex items-center gap-3 mt-3">
                      <Badge variant="outline" className={getSeverityBadge(alert.severity)}>
                        {alert.severity.toUpperCase()}
                      </Badge>
                      <Badge variant="secondary">{alert.type}</Badge>
                      <Badge variant="outline">{alert.region}</Badge>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3 w-3" />
                        {alert.timestamp}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {alert.status === 'unread' && (
                    <Button size="sm" variant="ghost">
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AlertsPanel;
