import Form from "./components/form";
import Posts from "./components/posts";

const App = () => {
  return (
    <main className="w-4/5 mx-auto">
      <header className="rounded-md shadow-md shadow-black/50 flex items-center justify-center  mt-4">
        <span className="text-5xl text-cyan-500">Memories</span>
        <img src="/images/memories.png" alt="" className="size-12" />
      </header>
      {/* Body */}
      <section className="grid grid-cols-12 gap-4 mt-10 px-4">
        <div className="col-span-12 md:col-span-7 ">
          <Posts />
        </div>
        <div className="col-span-12 md:col-span-5 ">
          <Form />
        </div>
      </section>
    </main>
  );
};

export default App;
