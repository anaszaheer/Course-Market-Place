import { Route, Routes } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import AddCourse from '../pages/Instructor/courses/AddCourse'
import UpdateCourse from '../pages/Instructor/courses/UpdateCourse'
import ViewCourse from '../pages/Instructor/courses/ViewCourses'
import AddStudents from '../pages/Instructor/students/AddStudents'
import UpdateStudents from '../pages/Instructor/students/UpdateStudents'
import ViewDeleteStudents from '../pages/Instructor/students/ViewStudents'
import InstructorHome from '../pages/Instructor/InstructorHome'

const InstructorRoutes = () => {
    return (
        <Routes>
            <Route element={<PublicLayout userRole='instructor' />}>
                <Route index element={<InstructorHome />} />
                <Route path="/addCourse" element={<AddCourse />} />
                <Route path="/editCourse" element={<UpdateCourse />} />
                <Route path="/viewCourses" element={<ViewCourse />} />
                <Route path="/addStudents" element={<AddStudents />} />
                <Route path="/editStudents" element={<UpdateStudents />} />
                <Route path="/viewStudents" element={<ViewDeleteStudents />} />
            </Route>
        </Routes>
    )
}

export default InstructorRoutes