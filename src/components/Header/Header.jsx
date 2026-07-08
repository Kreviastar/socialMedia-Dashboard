import './Header.css';
import './../../App.css'
import './../../index.css'
import './../ThemeToggle/ThemeToggle.css'
import ThemeToggle from '../ThemeToggle/ThemeToggle';


const Header = ({ toggleTheme }) => {
  return (
    <header>
       <div className="container header__container">
       <div className="header-left">
        <h1>Social Dashboard</h1>
        <p>Total Followers: 23,004</p>
        
      </div>
   
 <ThemeToggle onToggleTheme={toggleTheme} 
 />
    
       </div>
    </header>
  )
}

export default Header