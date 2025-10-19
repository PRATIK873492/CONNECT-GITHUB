import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Download, Play, Flag, CheckCircle, AlertCircle } from 'lucide-react';

const WorkflowBuilder = () => {
  const [selectedCountry, setSelectedCountry] = useState('india');

  const countries = [
    { value: 'india', label: '🇮🇳 India', flag: '🇮🇳' },
    { value: 'us', label: '🇺🇸 United States', flag: '🇺🇸' },
    { value: 'uk', label: '🇬🇧 United Kingdom', flag: '🇬🇧' },
    { value: 'eu', label: '🇪🇺 European Union', flag: '🇪🇺' },
    { value: 'singapore', label: '🇸🇬 Singapore', flag: '🇸🇬' },
    { value: 'australia', label: '🇦🇺 Australia', flag: '🇦🇺' }
  ];

  const workflows = {
    india: [
      { step: 1, name: 'Aadhaar Verification', required: true, description: 'Government-issued unique ID verification', status: 'required' },
      { step: 2, name: 'PAN Card Validation', required: true, description: 'Permanent Account Number verification for tax purposes', status: 'required' },
      { step: 3, name: 'Video KYC', required: true, description: 'Live video verification as per RBI guidelines', status: 'required' },
      { step: 4, name: 'Address Proof', required: true, description: 'Utility bill or rental agreement verification', status: 'required' },
      { step: 5, name: 'Bank Account Verification', required: false, description: 'Penny drop verification', status: 'optional' }
    ],
    us: [
      { step: 1, name: 'SSN Verification', required: true, description: 'Social Security Number validation', status: 'required' },
      { step: 2, name: 'Government ID', required: true, description: "Driver's license or state ID verification", status: 'required' },
      { step: 3, name: 'Credit Check', required: false, description: 'Credit history and score verification', status: 'optional' },
      { step: 4, name: 'Address Verification', required: true, description: 'USPS address validation', status: 'required' },
      { step: 5, name: 'OFAC Screening', required: true, description: 'Sanctions and watchlist screening', status: 'required' }
    ],
    uk: [
      { step: 1, name: 'Passport/ID Verification', required: true, description: 'Government-issued ID check', status: 'required' },
      { step: 2, name: 'National Insurance Number', required: true, description: 'NI number verification', status: 'required' },
      { step: 3, name: 'Address Proof', required: true, description: 'Bank statement or utility bill', status: 'required' },
      { step: 4, name: 'Right to Work Check', required: false, description: 'Employment eligibility verification', status: 'optional' },
      { step: 5, name: 'PEP Screening', required: true, description: 'Politically Exposed Person check', status: 'required' }
    ],
    eu: [
      { step: 1, name: 'EU ID Card Verification', required: true, description: 'National ID or passport validation', status: 'required' },
      { step: 2, name: 'GDPR Consent', required: true, description: 'Explicit consent for data processing', status: 'required' },
      { step: 3, name: 'Proof of Address', required: true, description: 'Residence verification document', status: 'required' },
      { step: 4, name: 'AML Screening', required: true, description: 'Anti-money laundering checks', status: 'required' },
      { step: 5, name: 'Biometric Verification', required: false, description: 'Face or fingerprint scan', status: 'optional' }
    ],
    singapore: [
      { step: 1, name: 'NRIC/FIN Verification', required: true, description: 'Singapore ID card verification', status: 'required' },
      { step: 2, name: 'MyInfo Integration', required: false, description: 'Government data platform integration', status: 'optional' },
      { step: 3, name: 'Face Verification', required: true, description: 'Liveness detection and face match', status: 'required' },
      { step: 4, name: 'Address Proof', required: true, description: 'Utility bill or bank statement', status: 'required' },
      { step: 5, name: 'MAS AML Check', required: true, description: 'Regulatory compliance screening', status: 'required' }
    ],
    australia: [
      { step: 1, name: 'Medicare Card Verification', required: true, description: 'Australian Medicare card check', status: 'required' },
      { step: 2, name: "Driver's License", required: true, description: 'State-issued license verification', status: 'required' },
      { step: 3, name: 'Document Verification Service', required: false, description: 'DVS government check', status: 'optional' },
      { step: 4, name: 'Address Validation', required: true, description: 'Australia Post address check', status: 'required' },
      { step: 5, name: '100 Point Check', required: true, description: 'Identity verification points system', status: 'required' }
    ]
  };

  const currentWorkflow = workflows[selectedCountry as keyof typeof workflows];
  const selectedCountryData = countries.find(c => c.value === selectedCountry);

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl text-slate-900 dark:text-white">Auto-Adaptive Onboarding Flow</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Configure and preview KYC workflows by jurisdiction
        </p>
      </div>

      {/* Country Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Select Country/Region</CardTitle>
          <CardDescription>Choose a jurisdiction to view compliance requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country.value} value={country.value}>
                      {country.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="h-4 w-4" />
              Export JSON Config
            </Button>
            <Button className="gap-2 bg-gradient-to-r from-indigo-600 to-teal-500">
              <Play className="h-4 w-4" />
              Test Workflow
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Workflow Preview */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-3">
                <span className="text-4xl">{selectedCountryData?.flag}</span>
                KYC Workflow for {selectedCountryData?.label.split(' ').slice(1).join(' ')}
              </CardTitle>
              <CardDescription className="mt-2">
                AI-optimized onboarding flow based on local regulations
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-lg px-4 py-2">
              {currentWorkflow.filter(s => s.required).length} Required Steps
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentWorkflow.map((step, index) => (
              <div
                key={step.step}
                className="relative flex items-start gap-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all"
              >
                {/* Step Number */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                  step.required
                    ? 'bg-gradient-to-br from-indigo-600 to-teal-500 text-white'
                    : 'bg-slate-300 dark:bg-slate-600 text-slate-700 dark:text-slate-300'
                }`}>
                  {step.step}
                </div>

                {/* Step Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg text-slate-900 dark:text-white">{step.name}</h4>
                    {step.required ? (
                      <Badge variant="destructive" className="gap-1">
                        <AlertCircle className="h-3 w-3" />
                        Required
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Optional
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {step.description}
                  </p>
                </div>

                {/* Connecting Line */}
                {index < currentWorkflow.length - 1 && (
                  <div className="absolute left-[1.4rem] top-16 bottom-[-1rem] w-0.5 bg-slate-300 dark:bg-slate-600" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Compliance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-slate-900 dark:text-white">{currentWorkflow.length}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Verification stages</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Required Checks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-slate-900 dark:text-white">
              {currentWorkflow.filter(s => s.required).length}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Mandatory verifications</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Est. Completion Time</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl text-slate-900 dark:text-white">3-5 min</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Average user time</p>
          </CardContent>
        </Card>
      </div>

      {/* JSON Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Code Preview</CardTitle>
          <CardDescription>Sample JSON configuration for API integration</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
{`{
  "country": "${selectedCountry}",
  "workflow": [
${currentWorkflow.map((step, idx) => `    {
      "step": ${step.step},
      "name": "${step.name}",
      "required": ${step.required},
      "description": "${step.description}"
    }${idx < currentWorkflow.length - 1 ? ',' : ''}`).join('\n')}
  ]
}`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
};

export default WorkflowBuilder;
