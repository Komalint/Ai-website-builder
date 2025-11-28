import { MdOutlineArrowUpward } from 'react-icons/md'
import './App.css'
import Navbar from './components/Navbar'
import { useState, useEffect } from 'react' // Import useEffect
import { ImMobile2, ImNewTab, ImPointDown } from 'react-icons/im';
import { IoMdClose, IoMdDownload } from 'react-icons/io';
import { BiSolidShow } from 'react-icons/bi';
import { FaEyeSlash, FaTabletAlt } from 'react-icons/fa';
import Editor from '@monaco-editor/react';
import { RiComputerLine } from 'react-icons/ri';
import { GoogleGenAI } from "@google/genai";
import { API_KEY } from './helper';
import { toast } from 'react-toastify';
import { FadeLoader } from 'react-spinners';

function App() {

  // Theme state: Initialize from localStorage or default to 'dark'
  const [theme, setTheme] = useState(
    localStorage.getItem('theme') || 'dark'
  );

  // Function to toggle theme and save to localStorage
  const toggleTheme = () => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };
  
  // useEffect to apply the theme class to the body element
  useEffect(() => {
    document.body.classList.remove('dark-theme', 'light-theme');
    // We assume the default state in :root is dark, so for light we apply a class
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.add('dark-theme');
    }
  }, [theme]);


  const [prompt, setPrompt] = useState("");
  const [isShowCode, setIsShowCode] = useState(false);
  const [isInNewTab, setIsInNewTab] = useState(false);
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState(
    `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="p-[10px]">
    <h1 class="text-[30px] font-[700]">JAI HIND ! WELCOME TO NIRMAN.AI
    </h1>
</body>
</html>
    `
  );

  const ai = new GoogleGenAI({apiKey: API_KEY});

    function extractCode(response) {
    const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/);
    return match ? match[1].trim() : response.trim();
  };

    const downloadCode = ()=> {
    let filename = "NirmanCode.html";
    let blob = new Blob([code], {type: "text/plain"});
    let url = URL.createObjectURL(blob);
    let a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
  };

async function getResponse() {

    if (prompt === "") {
      toast.error("Please eneter a prompt!");
      return;
    };

    setLoading(true);

    const text_prompt = `You are an expert frontend developer and UI/UX designer. The user will provide a detailed prompt describing what kind of website they want. Based on the user’s description, generate a fully working, production-ready website as a **single HTML file**. Use only **HTML, Tailwind CSS (via CDN)**, vanilla JavaScript, and GSAP (via CDN). 

Strict output rules:
- Return the website as a single fenced Markdown code block with the language tag. 
- Do NOT include any explanations, text, or extra code blocks outside that single block. Only the HTML file content. 

Technical requirements:
1. **Stack**: HTML + Tailwind CSS (via CDN) + vanilla JavaScript + GSAP (via CDN). Everything in one file. 
2. **Responsive**: Must be fully responsive (mobile, tablet, desktop) with modern grid and flex layouts.
3. **Theme**: Default **dark mode**, but if the website type fits better in light mode, auto-select light mode. Include a **toggle button** to switch between dark and light themes. 
4. **Animations & Interactions**: 
- GSAP scroll-based animations (fade, slide, stagger, parallax). 
- Smooth hover effects with scale, shadow, and gradient transitions. 
- Sticky navbar with subtle shadow on scroll.
- Animated gradient backgrounds or floating decorative shapes. 
5. **Visual richness**: 
- Use high-quality **royalty-free images** (Unsplash via direct URLs). 
- Apply **soft shadows, glassmorphism, or neumorphism** effects where suitable. 
- Modern cards, rounded corners, gradient buttons, hover animations. 
6. **UI Sections** (as per user request): 
- Sticky **Navbar** with logo + links + theme toggle. 
- **Hero section** with headline, subheadline, CTA button, and background image/gradient. 
- **Main content**: features grid, product showcase, gallery, blog cards, or whatever fits user’s request. 
- **Call to Action** with strong button. 
- **Footer** with the text: "Made with WebBuilder" 
7. **Code quality**: Clean, semantic HTML5, ARIA labels for accessibility, well-indented, professional Tailwind usag
8. **Performance**: Optimized. No external CSS/JS frameworks beyond Tailwind + GSAP. Use responsive images, gradients, inline SVGs, or Unsplash placeholders. 

Final instruction: Output only the single fenced Markdown code block with the full HTML file content. Nothing else. 
Website prompt: ${prompt}`

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: text_prompt
      ,
    });
    setCode(extractCode(response.text));
    console.log(response.text);
    setLoading(false);
}


  return (
    <>
    {/* Pass theme and toggleTheme to Navbar */}
    <Navbar theme={theme} toggleTheme={toggleTheme} /> 
    <div className='container'>
    <h3 className='text-[48px] font-semibold ml-[32px] mt-[60px]'>Create Websites With <span className='bg-gradient-to-br from-cyan-400 to-purple-700 bg-clip-text text-transparent'>NIRMAN.AI</span></h3>
    <p className='text-[18px] font-normal ml-[70px] mt-[12px] text-gray-600 w-[550px]'>Nirman is an AI-powered website builder that allows you to create stunning websites in minutes. Simply enter your content and let Nirman do the rest.</p>

    <div className='inputBox'>
      <textarea onChange={(e) => {setPrompt(e.target.value)}} value={prompt} placeholder='Describe your website in detail'></textarea>
      {
        prompt !== "" ?
        <>
          <i onClick={getResponse} className='text-[20px] w-[30px] h-[30px] flex items-center justify-center bg-gradient-to-br from-cyan-400 to-purple-700 rounded-[50%] cursor-pointer transition-all duration-300 hover:bg[#b3b3b3]
      hover:opacity-[.8] mt-[100px] mr-[20px]'><MdOutlineArrowUpward /></i>
        </> : ""
      }
    </div>

    <p className='text-[24px] font-[700] mt-[10vh] mr-[40px]'>Your AI-Generated Website will appear here<ImPointDown className='ml-[500px] mt-[-24px] text-yellow-500 h-[30px] w-[30px]' /></p>

    <div className='preview'>
      <div className='header w-full h-[70px]'>
        <h3 className='font-bold text-[20px]'>Live Preview</h3>
        <div className='icons flex items-center gap-[16px] ml-[690px]'>
        <div onClick={()=>{setIsInNewTab(true)}} className='icon !w-[auto] !p-[12px] flex items-center gap-[10px]'>Open in New Tab<ImNewTab /></div>
        <div onClick={downloadCode} className='icon !w-[auto] !p-[12px] flex items-center gap-[10px] bg-gradient-to-br from-cyan-400 to-purple-700 hover:opacity-[.8]'>Download<IoMdDownload /></div>
      </div>
      <div onClick={()=>{setIsShowCode(!isShowCode)}} className='icon !w-[auto] !p-[12px] flex items-center gap-[10px]'>{isShowCode ? "Hide Code" : "Show Code"}{isShowCode ? <FaEyeSlash /> :<BiSolidShow /> }</div>
      </div>

      {
        isShowCode ? <>
        <Editor height="100%" width="100%" theme='vs-dark' defaultLanguage="html" value={code} />
        </> : <>
        {
          loading ?
          <div className='w-full h-full flex items-center justify-center flex-col'>
             <FadeLoader color='#9933ff'/>
             <h3 className='text-[23px] mt-4 font-semibold'><span className='bg-gradient-to-br from-violet-400 to-purple-600 bg-clip-text text-transparent'>Generating</span> your website...</h3>
            </div> : 
          <>
          <iframe srcDoc={code} className='w-full bg-white'></iframe>
          </>
        }
        
        </>
      }
    </div>
   </div>

   {
    isInNewTab ? <>
    <div className='modelCon'>
      <div className='modelBox text-black'>
        <div className='header w-full h-[70px] px-[50px] flex items-center justify-between'>
          <h3 className='font-[700] text-[24px]'>Preview</h3>

          <div className='icons flex items-center gap-[15px]'>
            <div className='icon bg-transparent hover:bg-gradient-to-br from-cyan-400 to-purple-700 '><RiComputerLine /></div>
            <div className='icon bg-transparent hover:bg-gradient-to-br from-cyan-400 to-purple-700'><FaTabletAlt /></div>
            <div className='icon bg-transparent hover:bg-gradient-to-br from-cyan-400 to-purple-700'><ImMobile2 /></div>
          </div>

          <div className='icons'>
            <div className='icon' onClick={()=>{setIsInNewTab(false)}}><IoMdClose /></div>
          </div>
        </div>
        <iframe srcDoc={code} className='w-full newTabIframe'></iframe>
      </div>
    </div>
    </> : ""
   }
   </>
  )
}

export default App