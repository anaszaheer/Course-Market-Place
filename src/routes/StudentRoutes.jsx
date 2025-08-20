import { Routes, Route } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import StudentHome from '../pages/Student/StudentHome'
import BrowseCourses from '../pages/Student/Courses/BrowseCourses'
import CourseDetails from '../pages/Student/Courses/CourseDetails'
import MyCourses from '../pages/Student/Courses/MyCourses'
import Profile from '../pages/Student/Settings/Profile'
import MyReviews from '../pages/Student/Settings/MyReviews'

const StudentRoutes = () => {
    return (
        <Routes>
            <Route element={<PublicLayout userRole='student'/>}>
                <Route index element={<StudentHome />} />
                <Route path='/browseCourses' element={<BrowseCourses/>} />
                <Route path='/courseDetail' element={<CourseDetails />} />
                <Route path='/myCourses' element={<MyCourses />} />
                <Route path='/profile' element={<Profile />} />
                <Route path='/my-reviews' element={<MyReviews />} />
            </Route>
        </Routes>
    )
}

export default StudentRoutes