import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Search, Moon, Sun, MessageSquare, Globe, BarChart3, Workflow, AlertTriangle, FileText, Settings, BookOpen, Users, Home, Sparkles } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Toaster } from './components/ui/sonner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './components/ui/tooltip';
import DashboardOverview from './components/DashboardOverview';
import RegulationExplorer from './components/RegulationExplorer';
import WorkflowBuilder from './components/WorkflowBuilder';
import AlertsPanel from './components/AlertsPanel';
import ReportsPage from './components/ReportsPage';
import SettingsPage from './components/SettingsPage';
import AIAssistant from './components/AIAssistant';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: Home },
    { id: 'explorer', label: 'Global Regulation Explorer', icon: Globe },
    { id: 'workflow', label: 'Workflow Builder', icon: Workflow },
    { id: 'alerts', label: 'Alerts & Notifications', icon: AlertTriangle },
    { id: 'reports', label: 'Analytics & Reports', icon: FileText },
    { id: 'analytics', label: 'Compliance Analytics', icon: BarChart3 },
    { id: 'team', label: 'Team Management', icon: Users },
    { id: 'docs', label: 'Knowledge Base', icon: BookOpen },
    { id: 'settings', label: 'API Management', icon: Settings },
  ];

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardOverview />;
      case 'explorer':
        return <RegulationExplorer />;
      case 'workflow':
        return <WorkflowBuilder />;
      case 'alerts':
        return <AlertsPanel />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <TooltipProvider>
      <div className={darkMode ? 'dark' : ''}>
        <Toaster />
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
          {/* Header */}
          <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="sticky top-0 z-50 border-b bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm"
          >
            <div className="flex h-16 items-center gap-6 px-6">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h1 className="text-base font-semibold text-slate-900 dark:text-white">
                    RegWise AI
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Your Compliance Copilot</p>
                </div>
              </div>

              {/* Global Search */}
              <div className="flex-1 max-w-xl mx-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search regulations, countries, or compliance terms..."
                    className="pl-10 bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg h-10 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2">
                {/* AI Chat Button */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setAiChatOpen(!aiChatOpen)}
                      className="relative rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/30"
                    >
                      <MessageSquare className="h-5 w-5" />
                      <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-teal-500" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-sm">Chat with RegWise AI</p>
                  </TooltipContent>
                </Tooltip>

                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="relative rounded-lg">
                      <Bell className="h-5 w-5" />
                      <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
                        3
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel className="flex items-center justify-between">
                      <span>Recent Updates</span>
                      <Button variant="ghost" size="sm" className="h-6 text-xs">
                        Mark all read
                      </Button>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <div className="space-y-1 p-2">
                      {[
                        { title: 'EU GDPR Update', desc: 'New data breach notification requirements', time: '2 hours ago', type: 'urgent' },
                        { title: 'India DPDP Act', desc: 'New regulation published', time: '5 hours ago', type: 'info' },
                        { title: 'Compliance Report Ready', desc: 'Your Q3 audit report is ready', time: '1 day ago', type: 'success' }
                      ].map((notif, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg p-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors"
                        >
                          <div className="flex items-start gap-2">
                            <div className={`mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0 ${
                              notif.type === 'urgent' ? 'bg-red-500' :
                              notif.type === 'info' ? 'bg-blue-500' :
                              'bg-green-500'
                            }`} />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{notif.title}</p>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{notif.desc}</p>
                              <p className="text-xs text-slate-500 mt-1">{notif.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Dark Mode Toggle */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setDarkMode(!darkMode)}
                      className="rounded-lg"
                    >
                      {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-sm">{darkMode ? 'Switch to light mode' : 'Switch to dark mode'}</p>
                  </TooltipContent>
                </Tooltip>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="gap-2 rounded-lg">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" />
                        <AvatarFallback className="bg-blue-600 text-white text-xs">
                          JD
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div>
                        <p className="text-sm font-medium">John Doe</p>
                        <p className="text-xs text-slate-500">john@company.com</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Profile Settings</DropdownMenuItem>
                    <DropdownMenuItem>Team Settings</DropdownMenuItem>
                    <DropdownMenuItem>Billing & Plans</DropdownMenuItem>
                    <DropdownMenuItem>Documentation</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600 dark:text-red-400">
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </motion.header>

          <div className="flex">
            {/* Sidebar Navigation */}
            <motion.aside
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="sticky top-16 h-[calc(100vh-4rem)] w-64 border-r bg-white dark:bg-slate-900 overflow-y-auto"
            >
              <nav className="p-4 space-y-1">
                {navigationItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => setActivePage(item.id)}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.2 }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white dark:bg-slate-900 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  <span>All systems running smoothly</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>© 2025 RegWise AI</span>
                    <span>v2.1.0</span>
                  </div>
                  <div className="flex gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Terms</button>
                    <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Privacy</button>
                    <button className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">API Docs</button>
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderPage()}
                </motion.div>
              </AnimatePresence>
            </main>

            {/* AI Assistant Sidebar */}
            <AnimatePresence>
              {aiChatOpen && (
                <motion.div
                  initial={{ x: 300, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 300, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="sticky top-16 h-[calc(100vh-4rem)] w-96 border-l bg-white dark:bg-slate-900"
                >
                  <AIAssistant onClose={() => setAiChatOpen(false)} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

export default App;
