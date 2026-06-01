export default function Newsletter() {
    return (
      <section className="bg-primary py-14">
        <div className="container-main grid items-center gap-8 md:grid-cols-2">
          <div className="text-white">
            <p className="font-bold uppercase text-white/80">
              Sale 20% off all store
            </p>
            <h2 className="mt-2 text-4xl font-extrabold">
              Subscribe our Newsletter
            </h2>
          </div>
  
          <form className="flex overflow-hidden rounded-md bg-white">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="min-w-0 flex-1 px-6 py-4 outline-none"
            />
            <button
              type="submit"
              className="bg-dark px-8 font-bold text-white transition hover:bg-primary-dark"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    );
  }