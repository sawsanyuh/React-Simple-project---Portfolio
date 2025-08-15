

function Home(){
   return(<section className="home" id="home">
        <div className="home-content">
            <h3>Hello,it's Me</h3>
            <h1 >Sawsan Mohammad</h1>
            <h3> I'm a <span className="span">Full Stack Developer </span><span className="cursor">|</span></h3>
            <p>And I am passionate about technology and coding, I am enthusiastic about leveraging my skills
			 to create innovative solutions and impactful projects. </p>
            <div className="social-media">
                <a href="mailto:sawsanhani2002@gmail.com"><i className='bx bxs-envelope'></i></a>
                <a href="https://www.linkedin.com/in/sawsanhani/"><i className='bx bxl-linkedin' ></i></a>
                <a href="https://github.com/sawsanyuh"><i className='bx bxl-github' ></i></a>
                
            </div>
            <a href="/files/Sawsan Hani Resume.pdf" className="btn" download="">Download CV</a>

         </div>
         <div className="home-img">
            <img src="/assets/myphoto.jpg" alt="picture of sawsan mohammad"  /> 
         </div>

    </section>)
}
export default Home;