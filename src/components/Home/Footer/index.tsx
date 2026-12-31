import useModal from "@/components/Modal/useModal";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

export default function Footer() {

 const { open } = useModal();
  return (
    <footer className="relative mx-auto w-[95%] overflow-hidden rounded-t-[30px] px-4 pt-3 pb-12">
      <div className="absolute inset-x-0 -top-3 z-20 h-[40%] bg-[#6bade5] blur-[60px]"></div>
      <div className="relative z-30 container mx-auto">
        <div className="w-full">
          <img
            src="/svgs/virtual.svg"
            alt="Virtual"
            className="h-auto w-full"
          />
          <h1 className="mt-4 text-center text-xl font-semibold md:text-3xl">
           Deep work, done together. Log in. Lock in.
          </h1>
          <div className="my-9 flex justify-center">
            <Button
              variant={"outline"}
              className="!text-foreground h-12 !text-xl !font-medium hover:bg-white"
              onClick={() =>
        open([
          {
            modalId: "modal",
            openId: "contact-us",
          },
        ])
      }
            >
              Contact Us
            </Button>
          </div>
          <p className="text-center text-sm font-medium">
            © 2026 Luminous Labs. All rights reserved.
          </p>
          <div className="mt-12 mb-10 flex flex-col items-center justify-around gap-10 md:flex-row">
            <Link to="/">
              <div className="w-32 md:w-48">
                <img
                  src="/svgs/logo.svg"
                  alt="Logo"
                  className="h-auto w-full"
                />
              </div>
            </Link>
            <div className="flex items-center justify-between gap-4 md:gap-12">
              <p className="cursor-pointer">Privacy & Policy</p>
              <p className="cursor-pointer">Terms of Service</p>
            </div>
            <div className="flex items-center justify-center gap-6">
              <div className="cursor-pointer rounded-full border-2 border-[#393e53] p-2 md:p-4">
                <img
                  src="/svgs/linkedin.svg"
                  alt="LinkedIn"
                  className="h-3 w-3 md:h-5 md:w-5"
                />
              </div>
              <div className="cursor-pointer rounded-full border-2 border-[#393e53] p-2 md:p-4">
                <img
                  src="/svgs/facebook.svg"
                  alt="Facebook"
                  className="h-3 w-3 md:h-5 md:w-5"
                />
              </div>
              <div className="cursor-pointer rounded-full border-2 border-[#393e53] p-2 md:p-4">
                <img
                  src="/svgs/instagram.svg"
                  alt="Instagram"
                  className="h-3 w-3 md:h-5 md:w-5"
                />
              </div>
              <div className="cursor-pointer rounded-full border-2 border-[#393e53] p-2 md:p-4">
                <img
                  src="/svgs/youtube.svg"
                  alt="YouTube"
                  className="h-3 w-3 md:h-5 md:w-5"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 container mx-auto grid grid-cols-4 items-center justify-between gap-7 md:grid-cols-8 lg:grid-cols-12">
        <div className="h-[100%] w-full bg-[#262c43]"></div>
        <div className="h-[100%] w-full bg-[#262c43]"></div>
        <div className="h-[100%] w-full bg-[#262c43]"></div>
        <div className="h-[100%] w-full bg-[#262c43]"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] md:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] md:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] md:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] md:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] lg:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] lg:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] lg:flex"></div>
        <div className="hidden h-[100%] w-full bg-[#262c43] lg:flex"></div>
      </div>
    </footer>
  );
}
