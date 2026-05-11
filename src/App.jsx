import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Academic from './pages/Academic';
import Approvals from './pages/Approvals';

import ClubCommittee from './pages/ClubCommittee';
import AntiraggingCommitt from './pages/ClubAndCommitt/AntiraggingCommitt';
import GrievenceCommittee from './pages/ClubAndCommitt/GrievenceCommittee';
import InstituteIndustryInteractionCell from './pages/ClubAndCommitt/InstituteIndustryInteractionCell';
import Icc from './pages/ClubAndCommitt/Icc';
import Iqac from './pages/ClubAndCommitt/Iqac';
import ScStDevlopmentComm from './pages/ClubAndCommitt/ScStDevlopmentComm';
import StudentsGrievanceRedressalCommittee from './pages/ClubAndCommitt/StudentsGrievanceRedressalCommittee';
import AcademicCommittee from './pages/ClubAndCommitt/AcademicCommittee';
import StudentCounsellingCell from './pages/ClubAndCommitt/StudentCounsellingCell';
import WomanHarassment from './pages/ClubAndCommitt/WomanHarassment';
import RtiCell from './pages/ClubAndCommitt/RtiCell';
import Examination from './pages/Examination';
//import FacultyStaff from './pages/FacultyStaff';
// import StudentLife from './pages/StudentLife';

// import Clubs from './pages/Clubs';
import Faculty from './pages/Faculty';
import Mechanical from './pages/faculty/Mechanical';
import Electrical from './pages/faculty/Electrical';
import Civil from './pages/faculty/Civil';
import English from './pages/faculty/English';
import Mathematics from './pages/faculty/Mathematics';
import Electricalelctonics from './pages/faculty/Electricalelctonics';
import Electronics from './pages/faculty/Electronics';
import Computerscience from './pages/faculty/Computerscience';
import Etc from './pages/faculty/Etc';
import Aeie from './pages/faculty/Aeie';
import Physics from './pages/faculty/Physics';
import Chemistry from './pages/faculty/Chemistry';
import Administration from './pages/faculty/Administration';
import BoardMembers from "./pages/faculty/BoardMembers";


import StudentLife from './pages/StudentLife';
import Mandatory from './pages/Mandatory';
// import Examination from './pages/Examination';
// import Disclosure from './pages/Disclosure';
// import News from './pages/News';
 import Grievance from './pages/Grievance';
import Placement from './pages/Placement';
import FacultyFeedback from './pages/Feedback/FacultyFeedback';
import StudentFeedback from './pages/Feedback/StudentFeedback';
// import FAQs from './pages/FAQs';
 import Contact from './pages/Contact';
 import Notices from './components/acadamic_component/Notices';
import './App.css';
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <Router>
      <div className="app">
        <Header />
        <ScrollToTop />
        <main className="main-content" style={{minHeight:"20vh"}}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/academic" element={<Academic />} />
            <Route path="/approvals" element={<Approvals />} />
            <Route path="/examination" element={<Examination />} />
            <Route path="/club-committee" element={<ClubCommittee />} />
              <Route path="/antiragging-committee" element={<AntiraggingCommitt />} />
              <Route path="/GrievenceCommittee" element={<GrievenceCommittee />} />
              <Route path="/InstituteIndustryInteractionCell" element={<InstituteIndustryInteractionCell />} />
              <Route path="/Icc" element={<Icc />} />
              <Route path="/Iqac" element={<Iqac />} />
              <Route path="/ScStDevlopmentComm" element={<ScStDevlopmentComm />} />
              <Route path="/StudentsGrievanceRedressalCommittee" element={<StudentsGrievanceRedressalCommittee />} />
              <Route path="/AcademicCommittee" element={<AcademicCommittee />} />
              <Route path="/WomanHarassment" element={<WomanHarassment />} />
              <Route path="/RtiCell" element={<RtiCell />} />
              <Route path="/StudentCounsellingCell" element={<StudentCounsellingCell />} />
            
            
            <Route path="/student-life" element={<StudentLife />} />
            <Route path="/grievance" element={<Grievance />} />
            <Route path="/contact" element={<Contact />} /> 
            <Route path="/mandatory-disclosure" element={<Mandatory />} /> 

          <Route path="/Faculty" element={<Faculty />} />
            <Route path="/faculty/mechanical" element={<Mechanical />} />
            <Route path="/faculty/electrical" element={<Electrical />} />
            <Route path="/faculty/civil" element={<Civil />} />
            <Route path="/faculty/english" element={<English />} />
            <Route path="/faculty/mathematics" element={<Mathematics />} />
            <Route path="/faculty/electricalelctonics" element={<Electricalelctonics />} />
            <Route path="/faculty/electronics" element={<Electronics />} />
            <Route path="/faculty/cse" element={<Computerscience />} />
            <Route path="/faculty/etc" element={<Etc />} />
            <Route path="/faculty/ae&ie" element={<Aeie />} />
            <Route path="/faculty/physics" element={<Physics />} />
            <Route path="/faculty/chemistry" element={<Chemistry />} />
            <Route path="/faculty/administration" element={<Administration />} />
            <Route path="/faculty/boardMembers" element={<BoardMembers />} />

            
            <Route path="/placement" element={<Placement />} />
            <Route path="/faculty-feedback" element={<FacultyFeedback />} />
            <Route path="/student-feedback" element={<StudentFeedback />} />


            <Route path="/notices" element={<Notices />} />
            

            {/* <Route path="/faculty" element={<FacultyStaff />} />

            
            <Route path="/examination" element={<Examination />} />
            <Route path="/disclosure" element={<Disclosure />} />
            <Route path="/news" element={<News />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/faqs" element={<FAQs />} /> */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;