
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';

function App() {
  return (
    <>
    <Navbar title={5555}aboutText = "About TextUtils"/>
    <div className='container my-3'>

     <TextForm heading="enter the text to analyze"></TextForm>
    </div>
    </>
  );
}

export default App;
