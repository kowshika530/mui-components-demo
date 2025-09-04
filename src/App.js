
import './App.css';
import BasicAlerts from './Alert';
import ControlledAccordions from './components/Accordion';
import ResponsiveAppBar from './components/Appbar';
import BasicGrid from './components/Grid';
import RecipeReviewCard from './components/Card';
import ButtonsDemo from './components/Button';
function App() {
  return (
    <div className="App">
      <ResponsiveAppBar />
     <BasicAlerts />
     <ButtonsDemo />
     <ControlledAccordions /> 
     <BasicGrid /> 
     <RecipeReviewCard />
     </div>
  );
}
export default App;