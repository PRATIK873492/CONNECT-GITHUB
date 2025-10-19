import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Skeleton } from './ui/skeleton';
import { Search, Filter, ExternalLink, FileText, Globe, AlertCircle, CheckCircle, Sparkles, X } from 'lucide-react';

const RegulationExplorer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [loading, setLoading] = useState(false);

  const regulations = [
    {
      id: 1,
      title: 'General Data Protection Regulation (GDPR)',
      region: 'European Union',
      domain: 'Privacy',
      summary: 'Comprehensive data protection law requiring consent for data processing, data portability rights, and strict breach notification requirements within 72 hours.',
      lastUpdated: '2024-10-15',
      riskLevel: 'High',
      status: 'Active',
      link: 'https://gdpr.eu',
      flag: '🇪🇺'
    },
    {
      id: 2,
      title: 'Digital Personal Data Protection Act',
      region: 'India',
      domain: 'Privacy',
      summary: 'Indian data protection framework focusing on digital personal data processing, user consent, and data fiduciary obligations with significant penalties for non-compliance.',
      lastUpdated: '2024-09-28',
      riskLevel: 'High',
      status: 'Active',
      link: '#',
      flag: '🇮🇳'
    },
    {
      id: 3,
      title: 'Bank Secrecy Act (BSA)',
      region: 'United States',
      domain: 'AML',
      summary: 'Requires financial institutions to assist government agencies in detecting and preventing money laundering activities through comprehensive reporting.',
      lastUpdated: '2024-08-12',
      riskLevel: 'Medium',
      status: 'Active',
      link: '#',
      flag: '🇺🇸'
    },
    {
      id: 4,
      title: 'Payment Services Directive 2 (PSD2)',
      region: 'European Union',
      domain: 'Payments',
      summary: 'Regulates payment services and providers throughout the EU, promoting innovation, competition, and strong customer authentication in the payments market.',
      lastUpdated: '2024-09-05',
      riskLevel: 'Medium',
      status: 'Active',
      link: '#',
      flag: '🇪🇺'
    },
    {
      id: 5,
      title: 'Know Your Customer (KYC) Guidelines',
      region: 'United Kingdom',
      domain: 'KYC',
      summary: 'Framework for customer due diligence, identity verification, and ongoing monitoring to prevent financial crimes and terrorist financing.',
      lastUpdated: '2024-10-01',
      riskLevel: 'High',
      status: 'Active',
      link: '#',
      flag: '🇬🇧'
    },
    {
      id: 6,
      title: 'MAS Technology Risk Management',
      region: 'Singapore',
      domain: 'Security',
      summary: 'Guidelines for financial institutions to establish robust technology risk management frameworks and cybersecurity measures.',
      lastUpdated: '2024-07-20',
      riskLevel: 'Medium',
      status: 'Active',
      link: '#',
      flag: '🇸🇬'
    },
    {
      id: 7,
      title: 'California Consumer Privacy Act (CCPA)',
      region: 'United States',
      domain: 'Privacy',
      summary: 'State-level privacy law granting California residents rights over their personal information including right to know, delete, and opt-out of data sales.',
      lastUpdated: '2024-08-30',
      riskLevel: 'High',
      status: 'Active',
      link: '#',
      flag: '🇺🇸'
    },
    {
      id: 8,
      title: 'Anti-Money Laundering Directive (AMLD6)',
      region: 'European Union',
      domain: 'AML',
      summary: 'Sixth iteration of EU anti-money laundering directive expanding scope and penalties for violations, including cryptocurrency regulations.',
      lastUpdated: '2024-09-18',
      riskLevel: 'High',
      status: 'Active',
      link: '#',
      flag: '🇪🇺'
    }
  ];

  const filteredRegulations = regulations.filter(reg => {
    const matchesSearch = reg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reg.region.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === 'all' || reg.region === selectedRegion;
    const matchesDomain = selectedDomain === 'all' || reg.domain === selectedDomain;
    return matchesSearch && matchesRegion && matchesDomain;
  });

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-4xl font-semibold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
          Global Regulation Explorer
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2 text-lg">
          Search and explore compliance regulations across {regulations.length} jurisdictions
        </p>
      </motion.div>

      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="border-slate-200 dark:border-slate-800 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col gap-4">
              <div className="flex gap-4">
                <div className="flex-1 relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
                  <Input
                    placeholder="Search by regulation name, country, or keyword..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-12 bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-indigo-500/20"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="w-56 h-12 bg-slate-50 dark:bg-slate-800/50">
                    <SelectValue placeholder="All Regions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="European Union">🇪🇺 European Union</SelectItem>
                    <SelectItem value="United States">🇺🇸 United States</SelectItem>
                    <SelectItem value="United Kingdom">🇬🇧 United Kingdom</SelectItem>
                    <SelectItem value="India">🇮🇳 India</SelectItem>
                    <SelectItem value="Singapore">🇸🇬 Singapore</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                  <SelectTrigger className="w-56 h-12 bg-slate-50 dark:bg-slate-800/50">
                    <SelectValue placeholder="All Domains" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Domains</SelectItem>
                    <SelectItem value="KYC">KYC</SelectItem>
                    <SelectItem value="AML">AML</SelectItem>
                    <SelectItem value="Privacy">Privacy</SelectItem>
                    <SelectItem value="Payments">Payments</SelectItem>
                    <SelectItem value="Security">Security</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-sm">
                    {filteredRegulations.length} {filteredRegulations.length === 1 ? 'regulation' : 'regulations'} found
                  </Badge>
                  {(searchTerm || selectedRegion !== 'all' || selectedDomain !== 'all') && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedRegion('all');
                        setSelectedDomain('all');
                      }}
                      className="h-7 text-xs"
                    >
                      Clear filters
                    </Button>
                  )}
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                  <Filter className="h-3.5 w-3.5" />
                  Advanced Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Regulations Grid */}
      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence>
          {filteredRegulations.map((regulation, index) => (
            <motion.div
              key={regulation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <Card className="hover:shadow-2xl transition-all duration-300 border-slate-200 dark:border-slate-800 group">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl">{regulation.flag}</span>
                        <div className="flex-1">
                          <CardTitle className="text-xl group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {regulation.title}
                          </CardTitle>
                        </div>
                        <Badge
                          variant="outline"
                          className={`${
                            regulation.riskLevel === 'High'
                              ? 'border-red-500 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/20'
                              : 'border-amber-500 text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20'
                          }`}
                        >
                          {regulation.riskLevel} Priority
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                        <div className="flex items-center gap-1.5">
                          <Globe className="h-4 w-4" />
                          <span className="font-medium">{regulation.region}</span>
                        </div>
                        <span>•</span>
                        <Badge variant="secondary" className="font-medium">{regulation.domain}</Badge>
                        <span>•</span>
                        <div className="flex items-center gap-1.5">
                          <CheckCircle className="h-4 w-4 text-emerald-600" />
                          <span>{regulation.status}</span>
                        </div>
                        <span>•</span>
                        <span className="text-xs">Updated {regulation.lastUpdated}</span>
                      </div>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:border-indigo-600 transition-colors">
                          <Sparkles className="h-4 w-4" />
                          AI Summary
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-3xl">{regulation.flag}</span>
                            <DialogTitle className="text-2xl">{regulation.title}</DialogTitle>
                          </div>
                          <DialogDescription className="text-base">
                            AI-generated compliance summary and key requirements
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6 py-4">
                          <div>
                            <h4 className="text-sm font-semibold mb-2 text-slate-900 dark:text-white flex items-center gap-2">
                              <Globe className="h-4 w-4" />
                              Region & Domain
                            </h4>
                            <div className="flex gap-2">
                              <Badge variant="outline">{regulation.region}</Badge>
                              <Badge>{regulation.domain}</Badge>
                            </div>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold mb-3 text-slate-900 dark:text-white flex items-center gap-2">
                              <Sparkles className="h-4 w-4" />
                              AI-Generated Summary
                            </h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                              {regulation.summary}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold mb-3 text-slate-900 dark:text-white">Key Requirements</h4>
                            <ul className="space-y-2">
                              {[
                                'Implement comprehensive data protection impact assessments',
                                'Ensure explicit user consent mechanisms are properly implemented',
                                'Maintain detailed compliance documentation and audit trails',
                                'Conduct regular internal audits and compliance reviews',
                                'Establish incident response and breach notification procedures'
                              ].map((req, idx) => (
                                <motion.li
                                  key={idx}
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: idx * 0.1 }}
                                  className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg"
                                >
                                  <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                                  <span>{req}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                            <Button className="flex-1 gap-2 bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-700 hover:to-teal-600">
                              <ExternalLink className="h-4 w-4" />
                              View Original Document
                            </Button>
                            <Button variant="outline" className="flex-1 gap-2">
                              <FileText className="h-4 w-4" />
                              Generate Compliance Report
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-2">
                    {regulation.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs text-slate-500">Last updated: {regulation.lastUpdated}</span>
                    <Button variant="ghost" size="sm" className="gap-2 h-8 text-xs hover:text-indigo-600 dark:hover:text-indigo-400">
                      <ExternalLink className="h-3 w-3" />
                      View Source
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredRegulations.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <AlertCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No regulations found</h3>
          <p className="text-slate-600 dark:text-slate-400">Try adjusting your search criteria or filters</p>
        </motion.div>
      )}
    </div>
  );
};

export default RegulationExplorer;
