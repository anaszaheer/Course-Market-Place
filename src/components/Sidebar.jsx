import { Box, List, ListItem, ListItemText } from '@mui/material'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ExpandMore, ExpandLess } from '@mui/icons-material';

const Sidebar = ({ userRole }) => {

  const [openCourses, setOpenCourses] = useState(false)
  const [openStudents, setOpenStudents] = useState(false)
  console.log(userRole);

  return (
    <>
      {
        userRole === 'instructor' ?
          <Box
            sx={{
              width: { xs: '150px', sm: '200px', md: '260px' },
              height: '100vh',
              position: 'sticky',
              top: 0,
              backgroundColor: '#355E3B',
              color: 'white',
              paddingTop: 2,
              fontSize: "12px",
              flexShrink: 0
            }}
          >
            <List
              sx={{ color: "white" }}
            >
              <ListItem
                button
                component={Link}
                to="/instructor"
              >
                <ListItemText sx={{ color: "white" }}
                  primary="Home"
                />
              </ListItem>

              <ListItem button
                sx={{ cursor: "pointer" }}
                onClick={() => setOpenCourses(!openCourses)}
              >
                <ListItemText
                  primary="Courses"
                />
                {openCourses ? <ExpandLess /> : <ExpandMore />}
              </ListItem>
              {
                openCourses && (
                  <>
                    <ListItem button sx={{ pl: 4 }} component={Link} to="/instructor/addCourse">
                      <ListItemText primary="Add Course" sx={{ color: "white" }} />
                    </ListItem>
                    <ListItem button sx={{ pl: 4 }} component={Link} to="/instructor/editCourse">
                      <ListItemText primary="Edit Course" sx={{ color: "white" }} />
                    </ListItem>
                    <ListItem button sx={{ pl: 4 }} component={Link} to="/instructor/viewCourses">
                      <ListItemText primary="View Courses" sx={{ color: "white" }} />
                    </ListItem>
                  </>
                )
              }

              <ListItem button
                sx={{ cursor: "pointer" }}
                onClick={() => setOpenStudents(!openStudents)}
              >
                <ListItemText
                  primary="Students"
                />
                {openStudents ? <ExpandLess /> : <ExpandMore />}
              </ListItem>
              {
                openStudents && (
                  <>
                    <ListItem button component={Link} to="/instructor/addStudents" sx={{ pl: 4 }} >
                      <ListItemText sx={{ color: "white" }} primary="Add Students" />
                    </ListItem>
                    <ListItem button component={Link} to="/instructor/editStudents" sx={{ pl: 4 }}>
                      <ListItemText sx={{ color: "white" }} primary="Edit Students" />
                    </ListItem>
                    <ListItem button component={Link} to="/instructor/viewStudents" sx={{ pl: 4 }}>
                      <ListItemText sx={{ color: "white" }} primary="View Students" />
                    </ListItem>
                  </>
                )
              }
            </List>
          </Box>
          :
          <Box
            sx={{
              width: { xs: '150px', sm: '200px', md: '260px' },
              height: '100vh',
              position: 'sticky',
              top: 0,
              backgroundColor: '#355E3B',
              color: 'white',
              paddingTop: 2,
              fontSize: "12px",
              flexShrink: 0
            }}
          >
            <List
              sx={{ color: "white" }}
            >
              <ListItem
                button
                component={Link}
                to="/student"
              >
                <ListItemText sx={{ color: "white" }}
                  primary="Home"
                />
              </ListItem>

              <ListItem button
                sx={{ cursor: "pointer" }}
                onClick={() => setOpenCourses(!openCourses)}
              >
                <ListItemText
                  primary="Courses"
                />
                {openCourses ? <ExpandLess /> : <ExpandMore />}
              </ListItem>
              {
                openCourses && (
                  <>
                    <ListItem button sx={{ pl: 4 }} component={Link} to="/student/myCourses">
                      <ListItemText primary="My Courses" sx={{ color: "white" }} />
                    </ListItem>
                    <ListItem button sx={{ pl: 4 }} component={Link} to="/student/browseCourses">
                      <ListItemText primary="Browse Courses" sx={{ color: "white" }} />
                    </ListItem>
                    <ListItem button sx={{ pl: 4 }} component={Link} to="/student/courseDetail">
                      <ListItemText primary="Course Details" sx={{ color: "white" }} />
                    </ListItem>
                  </>
                )
              }

              <ListItem button
                sx={{ cursor: "pointer" }}
                onClick={() => setOpenStudents(!openStudents)}
              >
                <ListItemText
                  primary="Settings"
                />
                {openStudents ? <ExpandLess /> : <ExpandMore />}
              </ListItem>
              {
                openStudents && (
                  <>
                    <ListItem button component={Link} to="/student/profile" sx={{ pl: 4 }} >
                      <ListItemText sx={{ color: "white" }} primary="Profile" />
                    </ListItem>
                    <ListItem button component={Link} to="/student/my-reviews" sx={{ pl: 4 }}>
                      <ListItemText sx={{ color: "white" }} primary="My Reviews" />
                    </ListItem>
                  </>
                )
              }
            </List>
          </Box>
      }
    </>
  )
}

export default Sidebar