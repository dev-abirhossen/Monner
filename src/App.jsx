import { createBrowserRouter, RouterProvider, Route, createRoutesFromElements } from "react-router-dom"
import HomeIndex from "./pages/homePage/HomeIndex"
import AboutIndex from "./pages/aboutPage/AboutIndex"
import RootLayout from "./components/layout/RootLayout"
import ErrorPage from "./components/layout/ErrorPage"
import ContactIndex from "./pages/contactPage/ContactIndex"
import SolutionIndex from "./pages/solutionPage/SolutionIndex"
import FaqIndex from "./pages/faqPage/FaqIndex"
import ServiceIndex from "./pages/servicePage/ServiceIndex"
import BlogIndex from "./pages/blogPage/BlogIndex"

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="*" element={<ErrorPage />} />
        <Route element={<RootLayout />}>
          <Route path="/" element={<HomeIndex />} />
          <Route path="about" element={<AboutIndex />} />
          <Route path="/faq" element={<FaqIndex />} />
          <Route path="/contact" element={<ContactIndex/>}/>
          <Route path="/solution" element={<SolutionIndex/>}/>
          <Route path="/service" element={<ServiceIndex/>}/>
          <Route path="/blog" element={<BlogIndex/>}/>
        </Route>
      </>
    )
  )


  return (
    <RouterProvider router={router} />
  )
}

export default App
