import { Link, NavLink, Outlet, Route, Routes, useParams } from 'react-router-dom';
import courses from './courses';

// Navbar shared by every page. NavLink adds the "active" class by itself.
function Layout() {
  return (
    <>
      <nav aria-label="Primary">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <main>
        <Outlet />
      </main>
    </>
  );
}

function Home() {
  return (
    <>
      <h1>Welcome to the Course Catalog</h1>
      <p><Link to="/courses">Browse courses</Link> or read <Link to="/about">about this app</Link>.</p>
    </>
  );
}

function Courses() {
  return (
    <>
      <h1>Courses</h1>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`}>{course.title}</Link> by {course.instructor}
          </li>
        ))}
      </ul>
    </>
  );
}

function CourseDetail() {
  const { id } = useParams();
  const course = courses.find((c) => c.id === Number(id)); // URL values are strings

  if (!course) return <NotFound />;

  return (
    <>
      <h1>{course.title}</h1>
      <p>Instructor: {course.instructor}</p>
      <p>Credits: {course.credits}</p>
      <Link to="/courses">Back to courses</Link>
    </>
  );
}

function About() {
  return (
    <>
      <h1>About</h1>
      <p>A small React Router practice app that lists courses and shows their details.</p>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>404: Page not found</h1>
      <Link to="/">Back to home</Link>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id" element={<CourseDetail />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
