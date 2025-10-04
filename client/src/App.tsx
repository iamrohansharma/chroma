import { Route, Switch } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import NISTAssessment from "@/pages/NISTAssessment";
import EUAIActAssessment from "@/pages/EUAIActAssessment";
import GDPRAssessment from "@/pages/GDPRAssessment";
import ISO42001Assessment from "@/pages/ISO42001Assessment";
import NYCLaw144Assessment from "@/pages/NYCLaw144Assessment";
import ColoradoSBAssessment from "@/pages/ColoradoSBAssessment";
import SOC2Assessment from "@/pages/SOC2Assessment";
import SingaporeAssessment from "@/pages/SingaporeAssessment";
import ExportControlAssessment from "@/pages/ExportControlAssessment";
import CrossJurisdictionalSimulator from "@/pages/CrossJurisdictionalSimulator";
import MultiRegulationMapping from "@/pages/MultiRegulationMapping";

function App() {
  return (
    <>
      <Layout>
        <Switch>
          <Route path="/" component={Dashboard} />
          <Route path="/nist-ai-rmf" component={NISTAssessment} />
          <Route path="/eu-ai-act" component={EUAIActAssessment} />
          <Route path="/gdpr" component={GDPRAssessment} />
          <Route path="/iso-42001" component={ISO42001Assessment} />
          <Route path="/nyc-local-law-144" component={NYCLaw144Assessment} />
          <Route path="/colorado-sb-21-169" component={ColoradoSBAssessment} />
          <Route path="/soc2" component={SOC2Assessment} />
          <Route path="/singapore" component={SingaporeAssessment} />
          <Route path="/export-control" component={ExportControlAssessment} />
          <Route path="/cross-jurisdictional" component={CrossJurisdictionalSimulator} />
          <Route path="/multi-regulation" component={MultiRegulationMapping} />
          <Route>
            <div className="flex items-center justify-center h-screen">
              <h1 className="text-2xl font-light">404 - Page Not Found</h1>
            </div>
          </Route>
        </Switch>
      </Layout>
      <Toaster />
    </>
  );
}

export default App;
