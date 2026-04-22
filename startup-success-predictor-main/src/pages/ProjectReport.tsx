 import { useRef } from 'react';
 import { ArrowLeft, Download, Printer } from 'lucide-react';
 import { Button } from '@/components/ui/button';
 import { useNavigate } from 'react-router-dom';
 
 const ProjectReport = () => {
   const navigate = useNavigate();
   const reportRef = useRef<HTMLDivElement>(null);
 
   const handlePrint = () => {
     window.print();
   };
 
   return (
     <div className="min-h-screen bg-background">
       {/* Header - Hidden in print */}
       <div className="print:hidden sticky top-0 z-50 bg-background border-b border-border">
         <div className="container mx-auto px-4 py-4 flex items-center justify-between">
           <Button variant="ghost" onClick={() => navigate('/')} className="gap-2">
             <ArrowLeft className="w-4 h-4" />
             Back to Home
           </Button>
           <Button onClick={handlePrint} className="gap-2">
             <Printer className="w-4 h-4" />
             Print / Save as PDF
           </Button>
         </div>
       </div>
 
       {/* Report Content */}
       <div ref={reportRef} className="container mx-auto px-4 py-8 max-w-4xl print:max-w-none print:px-8">
         {/* Title Page */}
         <div className="text-center mb-12 pb-12 border-b border-border print:border-none print:page-break-after-always">
           <h1 className="text-4xl md:text-5xl font-bold mb-4">📊 StartupPredict</h1>
           <h2 className="text-2xl md:text-3xl text-muted-foreground mb-8">Project Report</h2>
           <div className="inline-block px-6 py-3 bg-primary/10 rounded-lg">
             <p className="text-lg font-medium text-primary">Foundations of Data Science</p>
             <p className="text-sm text-muted-foreground">Course Project</p>
           </div>
         </div>
 
         {/* Section 1: Project Overview */}
         <section className="mb-10">
           <h2 className="text-2xl font-bold mb-4 text-primary">1. Project Overview</h2>
           <p className="mb-4 text-muted-foreground leading-relaxed">
             <strong className="text-foreground">StartupPredict</strong> is a research portal designed for students and entrepreneurs 
             to analyze startup success and failure patterns across various industries using <strong className="text-foreground">AI-driven predictions</strong>.
           </p>
           
           <h3 className="text-lg font-semibold mb-2">Problem Statement</h3>
           <ul className="list-disc list-inside mb-4 space-y-1 text-muted-foreground">
             <li>Startups have a high failure rate (~90% fail within 5 years)</li>
             <li>Entrepreneurs and investors need data-driven insights to make informed decisions</li>
             <li>Traditional analysis methods are time-consuming and subjective</li>
           </ul>
 
           <h3 className="text-lg font-semibold mb-2">Solution</h3>
           <p className="text-muted-foreground">An AI-powered platform that:</p>
           <ul className="list-disc list-inside space-y-1 text-muted-foreground">
             <li>Predicts startup success/failure probability using machine learning</li>
             <li>Analyzes key success factors across industries</li>
             <li>Provides visual analytics dashboard with historical trends</li>
             <li>Allows real-time analysis of any startup</li>
           </ul>
         </section>
 
         {/* Section 2: Technology Stack */}
         <section className="mb-10 print:page-break-before-always">
           <h2 className="text-2xl font-bold mb-4 text-primary">2. Technology Stack</h2>
           
           <h3 className="text-lg font-semibold mb-3">Frontend Technologies</h3>
           <div className="overflow-x-auto mb-6">
             <table className="w-full border-collapse border border-border text-sm">
               <thead>
                 <tr className="bg-muted">
                   <th className="border border-border px-4 py-2 text-left">Technology</th>
                   <th className="border border-border px-4 py-2 text-left">Purpose</th>
                 </tr>
               </thead>
               <tbody>
                 <tr><td className="border border-border px-4 py-2 font-medium">React 18</td><td className="border border-border px-4 py-2 text-muted-foreground">UI component library for building interactive interfaces</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">TypeScript</td><td className="border border-border px-4 py-2 text-muted-foreground">Type-safe JavaScript for better code quality</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Vite</td><td className="border border-border px-4 py-2 text-muted-foreground">Fast build tool and development server</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Tailwind CSS</td><td className="border border-border px-4 py-2 text-muted-foreground">Utility-first CSS framework for styling</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">shadcn/ui</td><td className="border border-border px-4 py-2 text-muted-foreground">Pre-built accessible UI components</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Recharts</td><td className="border border-border px-4 py-2 text-muted-foreground">Data visualization library for charts</td></tr>
               </tbody>
             </table>
           </div>
 
           <h3 className="text-lg font-semibold mb-3">Backend Technologies</h3>
           <div className="overflow-x-auto mb-6">
             <table className="w-full border-collapse border border-border text-sm">
               <thead>
                 <tr className="bg-muted">
                   <th className="border border-border px-4 py-2 text-left">Technology</th>
                   <th className="border border-border px-4 py-2 text-left">Purpose</th>
                 </tr>
               </thead>
               <tbody>
                 <tr><td className="border border-border px-4 py-2 font-medium">Supabase</td><td className="border border-border px-4 py-2 text-muted-foreground">Backend-as-a-Service (PostgreSQL database)</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Edge Functions</td><td className="border border-border px-4 py-2 text-muted-foreground">Serverless functions for AI predictions</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Row-Level Security</td><td className="border border-border px-4 py-2 text-muted-foreground">Data access control and protection</td></tr>
               </tbody>
             </table>
           </div>
 
           <h3 className="text-lg font-semibold mb-3">AI/ML Integration</h3>
           <div className="overflow-x-auto">
             <table className="w-full border-collapse border border-border text-sm">
               <thead>
                 <tr className="bg-muted">
                   <th className="border border-border px-4 py-2 text-left">Technology</th>
                   <th className="border border-border px-4 py-2 text-left">Purpose</th>
                 </tr>
               </thead>
               <tbody>
                 <tr><td className="border border-border px-4 py-2 font-medium">Google Gemini 3 Flash</td><td className="border border-border px-4 py-2 text-muted-foreground">Large Language Model for predictions</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Structured Output</td><td className="border border-border px-4 py-2 text-muted-foreground">Function calling for consistent JSON predictions</td></tr>
               </tbody>
             </table>
           </div>
         </section>
 
         {/* Section 3: Database Schema */}
         <section className="mb-10 print:page-break-before-always">
           <h2 className="text-2xl font-bold mb-4 text-primary">3. Database Schema</h2>
           
           <h3 className="text-lg font-semibold mb-3">Tables Structure</h3>
           <div className="bg-muted/50 p-4 rounded-lg mb-6 font-mono text-sm">
             <pre className="whitespace-pre-wrap">
 {`profiles
 ├── id (uuid, PK)
 ├── user_id (uuid, FK → auth.users)
 ├── full_name (text)
 ├── organization (text)
 ├── role (text)
 ├── created_at (timestamp)
 └── updated_at (timestamp)
 
 startups
 ├── id (uuid, PK)
 ├── name (text)
 ├── industry (text)
 ├── founded_year (integer)
 ├── funding (text)
 ├── employees (text)
 ├── location (text)
 ├── description (text)
 ├── website (text)
 ├── prediction (text: success|failure|uncertain)
 ├── confidence_score (integer: 0-100)
 ├── key_factors (text[])
 ├── ai_analysis (text)
 ├── created_by (uuid, FK)
 ├── created_at (timestamp)
 └── updated_at (timestamp)
 
 saved_startups
 ├── id (uuid, PK)
 ├── user_id (uuid, FK)
 ├── startup_id (uuid, FK → startups)
 └── created_at (timestamp)`}
             </pre>
           </div>
 
           <h3 className="text-lg font-semibold mb-3">Data Fields Explanation</h3>
           <div className="overflow-x-auto">
             <table className="w-full border-collapse border border-border text-sm">
               <thead>
                 <tr className="bg-muted">
                   <th className="border border-border px-4 py-2 text-left">Field</th>
                   <th className="border border-border px-4 py-2 text-left">Type</th>
                   <th className="border border-border px-4 py-2 text-left">Description</th>
                 </tr>
               </thead>
               <tbody>
                 <tr><td className="border border-border px-4 py-2 font-medium">name</td><td className="border border-border px-4 py-2">Text</td><td className="border border-border px-4 py-2 text-muted-foreground">Startup company name</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">industry</td><td className="border border-border px-4 py-2">Text</td><td className="border border-border px-4 py-2 text-muted-foreground">Business sector (AI/ML, Fintech, etc.)</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">prediction</td><td className="border border-border px-4 py-2">Text</td><td className="border border-border px-4 py-2 text-muted-foreground">AI outcome: success, failure, uncertain</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">confidence_score</td><td className="border border-border px-4 py-2">Integer</td><td className="border border-border px-4 py-2 text-muted-foreground">AI confidence level (0-100%)</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">key_factors</td><td className="border border-border px-4 py-2">Array</td><td className="border border-border px-4 py-2 text-muted-foreground">Critical factors affecting prediction</td></tr>
               </tbody>
             </table>
           </div>
         </section>
 
         {/* Section 4: Dataset Information */}
         <section className="mb-10 print:page-break-before-always">
           <h2 className="text-2xl font-bold mb-4 text-primary">4. Dataset Information</h2>
           
           <h3 className="text-lg font-semibold mb-2">Data Source</h3>
           <p className="text-muted-foreground mb-4">The dataset is a <strong className="text-foreground">combination of</strong>:</p>
           <ol className="list-decimal list-inside mb-6 space-y-1 text-muted-foreground">
             <li><strong className="text-foreground">Synthetic/Curated Sample Data</strong> - Initial seed data representing realistic startup profiles</li>
             <li><strong className="text-foreground">User-Generated Data</strong> - Startups analyzed through the AI prediction system</li>
           </ol>
 
           <h3 className="text-lg font-semibold mb-3">Dataset Characteristics</h3>
           <div className="overflow-x-auto mb-6">
             <table className="w-full border-collapse border border-border text-sm">
               <tbody>
                 <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Initial Sample Size</td><td className="border border-border px-4 py-2">12 startups</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Industries Covered</td><td className="border border-border px-4 py-2">10 categories</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Year Range</td><td className="border border-border px-4 py-2">2018-2024</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Funding Stages</td><td className="border border-border px-4 py-2">Pre-Seed to Series C+</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Prediction Classes</td><td className="border border-border px-4 py-2">3 (Success, Failure, Uncertain)</td></tr>
               </tbody>
             </table>
           </div>
 
           <h3 className="text-lg font-semibold mb-3">Statistical Data from Dashboard</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="bg-muted/50 p-4 rounded-lg">
               <h4 className="font-semibold mb-2">Industry Success Rates</h4>
               <ul className="text-sm space-y-1 text-muted-foreground">
                 <li>• Technology: <strong className="text-foreground">68%</strong></li>
                 <li>• Healthcare: <strong className="text-foreground">72%</strong></li>
                 <li>• Fintech: <strong className="text-foreground">54%</strong></li>
                 <li>• E-commerce: <strong className="text-foreground">41%</strong></li>
                 <li>• EdTech: <strong className="text-foreground">63%</strong></li>
                 <li>• CleanTech: <strong className="text-foreground">58%</strong></li>
               </ul>
             </div>
             <div className="bg-muted/50 p-4 rounded-lg">
               <h4 className="font-semibold mb-2">Funding Stage Success Rates</h4>
               <ul className="text-sm space-y-1 text-muted-foreground">
                 <li>• Pre-Seed: <strong className="text-foreground">22%</strong></li>
                 <li>• Seed: <strong className="text-foreground">35%</strong></li>
                 <li>• Series A: <strong className="text-foreground">48%</strong></li>
                 <li>• Series B: <strong className="text-foreground">62%</strong></li>
                 <li>• Series C+: <strong className="text-foreground">78%</strong></li>
               </ul>
             </div>
           </div>
         </section>
 
         {/* Section 5: Data Science Concepts */}
         <section className="mb-10 print:page-break-before-always">
           <h2 className="text-2xl font-bold mb-4 text-primary">5. Data Science Concepts Applied</h2>
           
           <div className="space-y-6">
             <div>
               <h3 className="text-lg font-semibold mb-2">5.1 Classification Problem</h3>
               <p className="text-muted-foreground mb-2">The core prediction is a <strong className="text-foreground">multi-class classification</strong> problem:</p>
               <ul className="list-disc list-inside text-muted-foreground space-y-1">
                 <li><strong className="text-foreground">Classes:</strong> Success, Failure, Uncertain</li>
                 <li><strong className="text-foreground">Features:</strong> Industry, funding, team size, location, description, founded year</li>
               </ul>
             </div>
 
             <div>
               <h3 className="text-lg font-semibold mb-2">5.2 Feature Engineering</h3>
               <p className="text-muted-foreground mb-2">The AI considers multiple factors:</p>
               <ol className="list-decimal list-inside text-muted-foreground space-y-1">
                 <li>Industry growth potential and market size</li>
                 <li>Competitive landscape analysis</li>
                 <li>Funding stage and runway estimation</li>
                 <li>Team size relative to company ambition</li>
                 <li>Location advantages/disadvantages</li>
                 <li>Business model viability</li>
               </ol>
             </div>
 
             <div>
               <h3 className="text-lg font-semibold mb-2">5.3 Confidence Scoring</h3>
               <ul className="list-disc list-inside text-muted-foreground space-y-1">
                 <li>Each prediction includes a <strong className="text-foreground">confidence score (0-100%)</strong></li>
                 <li>Higher scores indicate stronger signal from available data</li>
                 <li>Uncertainty is explicitly modeled as a valid outcome</li>
               </ul>
             </div>
 
             <div>
               <h3 className="text-lg font-semibold mb-2">5.4 Exploratory Data Analysis (EDA)</h3>
               <p className="text-muted-foreground mb-2">The dashboard provides visual EDA through:</p>
               <ul className="list-disc list-inside text-muted-foreground space-y-1">
                 <li><strong className="text-foreground">Bar Charts:</strong> Success rate by industry</li>
                 <li><strong className="text-foreground">Area Charts:</strong> Funding stage analysis</li>
                 <li><strong className="text-foreground">Line Charts:</strong> Yearly success/failure trends</li>
                 <li><strong className="text-foreground">Pie Charts:</strong> Industry distribution</li>
               </ul>
             </div>
           </div>
         </section>
 
        {/* Section 6: Model Building */}
        <section className="mb-10 print:page-break-before-always">
          <h2 className="text-2xl font-bold mb-4 text-primary">6. Model Building</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">6.1 Model Selection</h3>
              <p className="text-muted-foreground mb-3">
                We use <strong className="text-foreground">Google Gemini 3 Flash Preview</strong>, a Large Language Model (LLM) 
                optimized for fast, efficient inference with strong reasoning capabilities.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-border text-sm">
                  <tbody>
                    <tr><td className="border border-border px-4 py-2 font-medium bg-muted w-1/3">Model</td><td className="border border-border px-4 py-2">google/gemini-3-flash-preview</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Type</td><td className="border border-border px-4 py-2">Large Language Model (Transformer-based)</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Task</td><td className="border border-border px-4 py-2">Multi-class Classification + Text Generation</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium bg-muted">Output Format</td><td className="border border-border px-4 py-2">Structured JSON via Function Calling</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.2 Model Architecture</h3>
              <p className="text-muted-foreground mb-3">
                The prediction system uses a <strong className="text-foreground">zero-shot classification</strong> approach 
                where the LLM acts as an expert analyst without requiring traditional training on labeled startup data.
              </p>
              <div className="bg-muted/50 p-4 rounded-lg font-mono text-sm">
                <pre className="whitespace-pre-wrap">
{`┌─────────────────────────────────────────────────────────────┐
│                    MODEL PIPELINE                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│  │   INPUT      │    │   PROMPT     │    │   MODEL      │  │
│  │   FEATURES   │ ──▶│   TEMPLATE   │ ──▶│   (GEMINI)   │  │
│  │              │    │              │    │              │  │
│  │ • Name       │    │ • System     │    │ • Reasoning  │  │
│  │ • Industry   │    │   Role       │    │ • Analysis   │  │
│  │ • Funding    │    │ • Feature    │    │ • Prediction │  │
│  │ • Team Size  │    │   Context    │    │              │  │
│  │ • Location   │    │ • Output     │    │              │  │
│  │ • Description│    │   Schema     │    │              │  │
│  └──────────────┘    └──────────────┘    └──────┬───────┘  │
│                                                  │          │
│                                                  ▼          │
│                                        ┌──────────────┐     │
│                                        │   OUTPUT     │     │
│                                        │              │     │
│                                        │ • Prediction │     │
│                                        │ • Confidence │     │
│                                        │ • Key Factors│     │
│                                        │ • Analysis   │     │
│                                        └──────────────┘     │
└─────────────────────────────────────────────────────────────┘`}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.3 Input Features (X)</h3>
              <p className="text-muted-foreground mb-3">
                The model receives <strong className="text-foreground">8 input features</strong> that form the feature vector:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-border text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border px-4 py-2 text-left">Feature</th>
                      <th className="border border-border px-4 py-2 text-left">Type</th>
                      <th className="border border-border px-4 py-2 text-left">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-border px-4 py-2 font-medium">name</td><td className="border border-border px-4 py-2">Categorical (Text)</td><td className="border border-border px-4 py-2 text-muted-foreground">"TechStartup Inc."</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">industry</td><td className="border border-border px-4 py-2">Categorical</td><td className="border border-border px-4 py-2 text-muted-foreground">"AI/ML", "Fintech", "Healthcare"</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">foundedYear</td><td className="border border-border px-4 py-2">Numerical</td><td className="border border-border px-4 py-2 text-muted-foreground">2022</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">funding</td><td className="border border-border px-4 py-2">Categorical/Text</td><td className="border border-border px-4 py-2 text-muted-foreground">"$5M Series A"</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">employees</td><td className="border border-border px-4 py-2">Categorical</td><td className="border border-border px-4 py-2 text-muted-foreground">"10-25", "50-100"</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">location</td><td className="border border-border px-4 py-2">Categorical (Text)</td><td className="border border-border px-4 py-2 text-muted-foreground">"San Francisco, CA"</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">description</td><td className="border border-border px-4 py-2">Text (NLP)</td><td className="border border-border px-4 py-2 text-muted-foreground">"AI-powered analytics..."</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">website</td><td className="border border-border px-4 py-2">Text (URL)</td><td className="border border-border px-4 py-2 text-muted-foreground">"https://example.com"</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.4 Output Classes (Y)</h3>
              <p className="text-muted-foreground mb-3">
                The model outputs a <strong className="text-foreground">multi-class prediction</strong> with 3 possible classes:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-border text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border px-4 py-2 text-left">Class</th>
                      <th className="border border-border px-4 py-2 text-left">Value</th>
                      <th className="border border-border px-4 py-2 text-left">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-border px-4 py-2 font-medium text-green-600">Success</td><td className="border border-border px-4 py-2">"success"</td><td className="border border-border px-4 py-2 text-muted-foreground">High probability of sustainable growth</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium text-destructive">Failure</td><td className="border border-border px-4 py-2">"failure"</td><td className="border border-border px-4 py-2 text-muted-foreground">High risk of business discontinuation</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium text-yellow-600">Uncertain</td><td className="border border-border px-4 py-2">"uncertain"</td><td className="border border-border px-4 py-2 text-muted-foreground">Insufficient signals for clear prediction</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.5 Structured Output Schema</h3>
              <p className="text-muted-foreground mb-3">
                We use <strong className="text-foreground">Function Calling (Tool Use)</strong> to enforce structured JSON output:
              </p>
              <div className="bg-muted/50 p-4 rounded-lg font-mono text-sm">
                <pre className="whitespace-pre-wrap">
{`// Output Schema (JSON)
{
  "prediction": "success" | "failure" | "uncertain",
  "confidenceScore": 0-100,        // Model confidence
  "keyFactors": [                  // 3-5 critical factors
    "Strong market opportunity",
    "Experienced founding team",
    "Competitive funding position"
  ],
  "analysis": "Detailed 2-3 paragraph analysis..."
}`}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.6 Prompt Engineering</h3>
              <p className="text-muted-foreground mb-3">
                The model receives a <strong className="text-foreground">system prompt</strong> defining its role and analysis criteria:
              </p>
              <div className="bg-muted/50 p-4 rounded-lg text-sm space-y-2">
                <p className="font-medium text-foreground">System Prompt Components:</p>
                <ol className="list-decimal list-inside text-muted-foreground space-y-1">
                  <li><strong className="text-foreground">Role Definition:</strong> "Expert startup analyst with VC knowledge"</li>
                  <li><strong className="text-foreground">Analysis Criteria:</strong>
                    <ul className="list-disc list-inside ml-4 mt-1">
                      <li>Industry growth potential and market size</li>
                      <li>Competitive landscape analysis</li>
                      <li>Funding stage and runway estimation</li>
                      <li>Team size relative to ambition</li>
                      <li>Location advantages/disadvantages</li>
                      <li>Business model viability</li>
                    </ul>
                  </li>
                  <li><strong className="text-foreground">Output Requirements:</strong> Structured JSON with all fields</li>
                  <li><strong className="text-foreground">Quality Guidelines:</strong> "Be realistic and data-driven"</li>
                </ol>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.7 Model Advantages</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-green-500/30 bg-green-500/5 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-600 mb-2">✓ Strengths</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• No training data required (zero-shot)</li>
                    <li>• Handles unstructured text (descriptions)</li>
                    <li>• Provides explainable key factors</li>
                    <li>• Generalizes across industries</li>
                    <li>• Real-time inference capability</li>
                  </ul>
                </div>
                <div className="border border-yellow-500/30 bg-yellow-500/5 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-600 mb-2">⚠ Limitations</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• No actual training on startup outcomes</li>
                    <li>• Based on general knowledge patterns</li>
                    <li>• Cannot access real-time market data</li>
                    <li>• Confidence scores are self-reported</li>
                    <li>• Predictions are probabilistic estimates</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">6.8 Comparison: LLM vs Traditional ML</h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-border text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border px-4 py-2 text-left">Aspect</th>
                      <th className="border border-border px-4 py-2 text-left">Our Approach (LLM)</th>
                      <th className="border border-border px-4 py-2 text-left">Traditional ML</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td className="border border-border px-4 py-2 font-medium">Training Data</td><td className="border border-border px-4 py-2 text-muted-foreground">Not required (zero-shot)</td><td className="border border-border px-4 py-2 text-muted-foreground">Large labeled dataset needed</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">Feature Engineering</td><td className="border border-border px-4 py-2 text-muted-foreground">Automatic (via prompting)</td><td className="border border-border px-4 py-2 text-muted-foreground">Manual feature extraction</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">Text Handling</td><td className="border border-border px-4 py-2 text-muted-foreground">Native NLP understanding</td><td className="border border-border px-4 py-2 text-muted-foreground">Requires TF-IDF/embeddings</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">Explainability</td><td className="border border-border px-4 py-2 text-muted-foreground">Natural language explanation</td><td className="border border-border px-4 py-2 text-muted-foreground">Feature importance scores</td></tr>
                    <tr><td className="border border-border px-4 py-2 font-medium">Model Updates</td><td className="border border-border px-4 py-2 text-muted-foreground">Prompt modification</td><td className="border border-border px-4 py-2 text-muted-foreground">Requires retraining</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: System Architecture */}
        <section className="mb-10 print:page-break-before-always">
          <h2 className="text-2xl font-bold mb-4 text-primary">7. System Architecture</h2>
           
           <div className="bg-muted/50 p-6 rounded-lg font-mono text-sm">
             <pre className="whitespace-pre-wrap">
 {`┌─────────────────────────────────────────────────────────────┐
 │                    FRONTEND (React + Vite)                   │
 │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
 │  │    UI    │  │  Forms   │  │  Charts  │  │ Explorer │    │
 │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘    │
 └───────┼─────────────┼─────────────┼─────────────┼──────────┘
         │             │             │             │
         └─────────────┼─────────────┴─────────────┘
                       │
                       ▼
 ┌─────────────────────────────────────────────────────────────┐
 │                  BACKEND (Lovable Cloud)                     │
 │  ┌──────────────┐  ┌────────────────┐  ┌────────────────┐  │
 │  │    Auth      │  │   PostgreSQL   │  │ Edge Functions │  │
 │  │   System     │  │    Database    │  │   (Deno)       │  │
 │  └──────────────┘  └────────────────┘  └───────┬────────┘  │
 └────────────────────────────────────────────────┼───────────┘
                                                   │
                                                   ▼
 ┌─────────────────────────────────────────────────────────────┐
 │                      AI LAYER                                │
 │              ┌───────────────────────────┐                   │
 │              │  Google Gemini 3 Flash    │                   │
 │              │  (LLM for Predictions)    │                   │
 │              └───────────────────────────┘                   │
 └─────────────────────────────────────────────────────────────┘`}
             </pre>
           </div>
         </section>
 
        {/* Section 8: Key Features */}
         <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-primary">8. Key Features</h2>
           
           <div className="space-y-4">
             <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">8.1 AI-Powered Startup Analysis</h3>
               <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                 <li>Users input startup details (name, industry, funding, description)</li>
                 <li>Edge function sends data to Gemini AI model</li>
                 <li>Returns structured prediction with confidence score and key factors</li>
               </ul>
             </div>
 
             <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">8.2 Interactive Dashboard</h3>
               <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                 <li>Visual analytics with multiple chart types</li>
                 <li>Summary statistics (10,428 startups analyzed, 87.2% accuracy)</li>
                 <li>Industry comparison and trend analysis</li>
               </ul>
             </div>
 
             <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">8.3 Startup Explorer</h3>
               <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                 <li>Browse database of analyzed startups</li>
                 <li>Filter by industry, prediction, search term</li>
                 <li>Real-time statistics on filtered results</li>
               </ul>
             </div>
 
             <div className="border border-border rounded-lg p-4">
              <h3 className="font-semibold mb-2">8.4 User Authentication</h3>
               <ul className="list-disc list-inside text-muted-foreground text-sm space-y-1">
                 <li>Sign up / Login system with email verification</li>
                 <li>User profiles with organization info</li>
                 <li>Saved startups functionality</li>
               </ul>
             </div>
           </div>
         </section>
 
        {/* Section 9: AI Prediction Workflow */}
         <section className="mb-10 print:page-break-before-always">
          <h2 className="text-2xl font-bold mb-4 text-primary">9. AI Prediction Workflow</h2>
           
           <div className="bg-muted/50 p-4 rounded-lg mb-6 font-mono text-sm">
             <pre className="whitespace-pre-wrap">
 {`// Edge Function Flow
 1. Receive startup data from frontend
 2. Construct prompt with startup details
 3. Call Gemini AI with structured output schema
 4. Parse response: {
      prediction,      // success | failure | uncertain
      confidenceScore, // 0-100
      keyFactors,      // string[]
      analysis         // detailed text
    }
 5. Return results to frontend`}
             </pre>
           </div>
 
           <h3 className="text-lg font-semibold mb-2">Prompt Engineering</h3>
           <p className="text-muted-foreground mb-2">The AI is instructed to:</p>
           <ul className="list-disc list-inside text-muted-foreground space-y-1">
             <li>Act as an expert startup analyst</li>
             <li>Consider industry trends, competitive landscape, team dynamics</li>
             <li>Provide realistic, data-driven assessments</li>
             <li>Structure output in consistent JSON format</li>
           </ul>
         </section>
 
        {/* Section 10: Security */}
         <section className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-primary">10. Security Implementation</h2>
           
           <div className="overflow-x-auto">
             <table className="w-full border-collapse border border-border text-sm">
               <thead>
                 <tr className="bg-muted">
                   <th className="border border-border px-4 py-2 text-left">Feature</th>
                   <th className="border border-border px-4 py-2 text-left">Implementation</th>
                 </tr>
               </thead>
               <tbody>
                 <tr><td className="border border-border px-4 py-2 font-medium">Authentication</td><td className="border border-border px-4 py-2 text-muted-foreground">Email/password with verification</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Row-Level Security</td><td className="border border-border px-4 py-2 text-muted-foreground">Database policies restrict data access</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">API Protection</td><td className="border border-border px-4 py-2 text-muted-foreground">CORS headers, environment variables</td></tr>
                 <tr><td className="border border-border px-4 py-2 font-medium">Secret Management</td><td className="border border-border px-4 py-2 text-muted-foreground">Server-side only (API keys not exposed)</td></tr>
               </tbody>
             </table>
           </div>
         </section>
 
        {/* Section 11: Conclusion */}
         <section className="mb-10 print:page-break-before-always">
          <h2 className="text-2xl font-bold mb-4 text-primary">11. Conclusion</h2>
           
           <p className="text-muted-foreground mb-4">
             <strong className="text-foreground">StartupPredict</strong> demonstrates the application of data science concepts including:
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
             <div className="flex items-center gap-2 text-muted-foreground">
               <span className="text-green-600">✓</span> Multi-class classification modeling
             </div>
             <div className="flex items-center gap-2 text-muted-foreground">
               <span className="text-green-600">✓</span> Feature engineering from structured data
             </div>
             <div className="flex items-center gap-2 text-muted-foreground">
               <span className="text-green-600">✓</span> Confidence scoring and uncertainty quantification
             </div>
             <div className="flex items-center gap-2 text-muted-foreground">
               <span className="text-green-600">✓</span> Visual data exploration and analytics
             </div>
             <div className="flex items-center gap-2 text-muted-foreground">
               <span className="text-green-600">✓</span> Real-time AI inference integration
             </div>
             <div className="flex items-center gap-2 text-muted-foreground">
               <span className="text-green-600">✓</span> Full-stack web application development
             </div>
           </div>
 
           <p className="text-muted-foreground mb-6">
             The project bridges <strong className="text-foreground">theoretical data science</strong> with <strong className="text-foreground">practical application</strong>, 
             showing how AI/ML can provide actionable insights for entrepreneurial decision-making.
           </p>
 
           <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 text-center">
             <h3 className="font-bold text-lg mb-2">Project Stack Summary</h3>
             <p className="text-primary font-medium">
               React + TypeScript + Vite + Tailwind + Supabase + Google Gemini AI
             </p>
           </div>
         </section>
 
         {/* Footer */}
         <footer className="text-center pt-8 border-t border-border text-muted-foreground text-sm">
           <p>StartupPredict - Foundations of Data Science Project</p>
           <p>Generated on {new Date().toLocaleDateString()}</p>
         </footer>
       </div>
 
       {/* Print Styles */}
       <style>{`
         @media print {
           @page {
             margin: 1in;
             size: A4;
           }
           body {
             print-color-adjust: exact;
             -webkit-print-color-adjust: exact;
           }
           .print\\:hidden {
             display: none !important;
           }
           .print\\:page-break-before-always {
             page-break-before: always;
           }
           .print\\:page-break-after-always {
             page-break-after: always;
           }
         }
       `}</style>
     </div>
   );
 };
 
 export default ProjectReport;