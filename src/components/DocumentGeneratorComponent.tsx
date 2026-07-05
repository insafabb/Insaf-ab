import React, { useState } from 'react';
import { DOCUMENT_TEMPLATES } from '../data/templates';
import { googleSignIn, getAccessToken, setAccessToken } from '../firebase';
import { 
  FileText, 
  Copy, 
  Check, 
  FileCheck, 
  ArrowRight, 
  ExternalLink,
  ChevronRight,
  RefreshCw,
  LogIn
} from 'lucide-react';

interface DocumentGeneratorProps {
  currentUser: any;
}

export default function DocumentGeneratorComponent({ currentUser }: DocumentGeneratorProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('fir-draft');
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [generatedDoc, setGeneratedDoc] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [exporting, setExporting] = useState<boolean>(false);
  const [googleDocUrl, setGoogleDocUrl] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  const selectedTemplate = DOCUMENT_TEMPLATES.find(t => t.id === selectedTemplateId) || DOCUMENT_TEMPLATES[0];

  const handleInputChange = (fieldId: string, val: string) => {
    setFormValues(prev => ({
      ...prev,
      [fieldId]: val
    }));
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Fill empty fields with defaults
    const finalValues: Record<string, string> = {};
    selectedTemplate.fields.forEach(field => {
      finalValues[field.id] = formValues[field.id] !== undefined ? formValues[field.id] : (field.defaultValue || '');
    });

    const text = selectedTemplate.generateContent(finalValues);
    setGeneratedDoc(text);
    setGoogleDocUrl(''); // clear previous export link
    setAuthError('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedDoc);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetForm = () => {
    setFormValues({});
    setGeneratedDoc('');
    setGoogleDocUrl('');
    setAuthError('');
  };

  const handleExportToGoogleDocs = async () => {
    try {
      setExporting(true);
      setAuthError('');

      let token = getAccessToken();

      // If user is not logged in or doesn't have an access token, prompt sign in
      if (!currentUser || !token) {
        const signInResult = await googleSignIn();
        if (signInResult) {
          token = signInResult.accessToken;
        } else {
          throw new Error('Authentication was cancelled or failed to retrieve credentials');
        }
      }

      if (!token) {
        throw new Error('Could not retrieve Google OAuth access token. Please Sign In again.');
      }

      // Call the full stack backend proxy API
      const response = await fetch('/api/create-google-doc', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          title: selectedTemplate.name,
          content: generatedDoc
        })
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData.details || resData.error || 'Failed to export document');
      }

      setGoogleDocUrl(resData.documentUrl);

    } catch (err: any) {
      console.error('Export error:', err);
      setAuthError(err.message || 'An error occurred during Google Docs export.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#030712] text-slate-100">
      {/* Page Title */}
      <div className="text-center mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Legal <span className="text-blue-400">Document Generator</span>
        </h1>
        <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto">
          Generate professional, legally-structured Indian drafts and templates instantly. Export to Google Docs or copy straight to your clipboard.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Template Selector & Fields Form */}
        <div className="lg:col-span-5 bg-slate-900/40 p-6 rounded-2xl border border-slate-800/80 shadow-2xl space-y-6 backdrop-blur-xs">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">Select Template</label>
            <div className="space-y-1.5">
              {DOCUMENT_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.id}
                  onClick={() => {
                    setSelectedTemplateId(tpl.id);
                    setFormValues({});
                    setGeneratedDoc('');
                    setGoogleDocUrl('');
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border flex items-center justify-between text-sm transition-all duration-300 cursor-pointer ${
                    tpl.id === selectedTemplateId
                      ? 'bg-blue-600/20 border-blue-500/40 font-semibold text-blue-400'
                      : 'border-slate-800/40 hover:bg-slate-900 hover:border-slate-700 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <FileText className={`w-4 h-4 ${tpl.id === selectedTemplateId ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span>{tpl.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-6">
            <h3 className="font-display font-bold text-white text-base mb-1">{selectedTemplate.name}</h3>
            <p className="text-xs text-slate-400 mb-6">{selectedTemplate.description}</p>

            <form onSubmit={handleGenerate} className="space-y-4">
              {selectedTemplate.fields.map((field) => (
                <div key={field.id} className="font-sans">
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    {field.label}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      value={formValues[field.id] !== undefined ? formValues[field.id] : (field.defaultValue || '')}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      rows={3}
                      required
                      className="w-full px-3 py-2 border border-slate-800 rounded-lg text-sm bg-slate-950 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all"
                    />
                  ) : (
                    <input
                      type={field.type}
                      value={formValues[field.id] !== undefined ? formValues[field.id] : (field.defaultValue || '')}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      required
                      className="w-full px-3 py-2 border border-slate-800 rounded-lg text-sm bg-slate-950 text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-400 transition-all"
                    />
                  )}
                </div>
              ))}

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-4 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Clear
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileCheck className="w-4 h-4" />
                  Generate Draft
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Live Preview Parchment Panel */}
        <div className="lg:col-span-7 bg-slate-900/40 p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-2xl min-h-[400px] flex flex-col justify-between backdrop-blur-xs">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
              <h3 className="font-display font-bold text-white text-lg flex items-center gap-2">
                <FileText className="text-blue-400" />
                Live Preview
              </h3>
              {generatedDoc && (
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="p-2 hover:bg-slate-800 text-slate-300 rounded-lg transition-all text-xs font-semibold flex items-center gap-1.5 border border-slate-800 cursor-pointer"
                    title="Copy to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-green-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-blue-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {generatedDoc ? (
              <div className="bg-slate-950 border border-slate-800/80 p-6 md:p-8 rounded-xl font-mono text-xs md:text-sm text-slate-200 leading-relaxed max-h-[500px] overflow-y-auto whitespace-pre-wrap shadow-inner">
                {generatedDoc}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-950/20 rounded-xl border border-dashed border-slate-800/80">
                <FileText className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <h4 className="font-semibold text-slate-400 text-sm">No Document Draft Generated</h4>
                <p className="text-slate-500 text-xs max-w-xs mx-auto mt-2 leading-relaxed">
                  Fill in the input fields on the left panel and click "Generate Draft" to populate the document.
                </p>
              </div>
            )}
          </div>

          {generatedDoc && (
            <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">Google Docs Export Integration</h4>
                  <p className="text-xs text-slate-400">Save this draft straight to your Google Docs account securely.</p>
                </div>

                {googleDocUrl ? (
                  <a
                    href={googleDocUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="w-full md:w-auto bg-green-600 hover:bg-green-500 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    Open in Google Docs
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <button
                    onClick={handleExportToGoogleDocs}
                    disabled={exporting}
                    className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {exporting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Exporting...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Export to Google Docs</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {authError && (
                <div className="bg-red-500/10 border-l-4 border-red-500 p-3 rounded-lg text-xs text-red-400">
                  {authError}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
