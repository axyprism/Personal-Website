import Home from '@/pages/Home';
import Projects from '@/pages/Projects';
import About from '@/pages/About';
import { Route, Routes } from 'react-router-dom';
import "../styles/pageloader.css"

export function Pageloader() {
    return <div className="pageloader">
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/projects' element={<Projects/>}/>
            <Route path='/about' element={<About/>}/>
      </Routes> 
    </div>
}

export default Pageloader;