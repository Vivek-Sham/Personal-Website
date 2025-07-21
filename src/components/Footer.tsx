function Footer() {
  return (
    <footer className="border-t">
      <div className=" p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mx-[1.5rem] sm:mx-[2rem] lg:mx-[4rem]">
        <p className="text-center text-sm/relaxed order-2 sm:order-1">
          <span className="px-[.2rem]">©</span>
          {new Date().getFullYear()}
          <span className="px-[.2rem]">•</span>Vivek Sham
        </p>
      </div>
    </footer>
  );
}

export default Footer;
