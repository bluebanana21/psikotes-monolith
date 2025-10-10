import { div } from "framer-motion/client"



const Footer = () => {
    return (
        <div>
            <footer className="footer sm:footer-horizontal justify-center bg-slate-50 p-4">
          <aside className="flex grid-flow-col text-black">
            <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
          </aside>
        </footer>
        </div>
    )
}

export default Footer;