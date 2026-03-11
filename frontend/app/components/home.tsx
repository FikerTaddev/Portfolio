

export default function Home() {
    return (
        <section id="Home" className="flex flex-col items-center justify-center gap-2 ">
            <h1 className="text-5xl font-heading ">Meet Your Next developer</h1>
            <h3 className="text-center max-w-xl">I'm Fiker A fullstack developer I have experience <span className=" link-hover-gradient underline">Building </span> and<span className="link-hover-gradient underline "> shipping </span> functional products</h3>
            <div className="flex gap-2 mt-10">
                <a href="#contact" className="font-handwritten  text-slate-700 italic">
                    contact →
                </a>
                <a href="#work" className="font-handwritten  text-slate-700 italic">
                    my work →
                </a>
            </div>
        </section>
    )
}