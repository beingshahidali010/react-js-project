import React from 'react'
import Navigation from './Components/Navigation'
import Articles from './Components/UI/Articles'
import WorkUs from './Components/UI/WorkUs'
import Feedback from './Components/UI/Feedback'
import Ourprojects from './Components/UI/Ourprojects'
import ProjectDetail from './Components/UI/ProjectDetail'
import Ads from './Components/UI/Ads'
import OurPlans from './Components/UI/OurPlans'
import Ourmembers from './Components/UI/Ourmembers'
import Contactus from './Components/UI/Contactus'
import Footericon from './Components/Footericon'
import FooterName from './Components/FooterName'
function App() {
  return (
    <div>
      <Navigation />
      <Articles />
      <WorkUs />
      <Feedback />
      <Ourprojects />
      <ProjectDetail />
      <Ads />
      <OurPlans />
      <Ourmembers />
      <Contactus />
      <Footericon />
      <FooterName />
    </div>
  )
}

export default App