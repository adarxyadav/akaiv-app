"use client";

import Image from "next/image";
import { useState } from "react";
import { Ripple } from "@/components/ui/ripple";
import { motion } from "framer-motion";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const closeModal = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsModalOpen(false);
      setIsClosing(false);
    }, 250);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/notion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          closeModal();
          setTimeout(() => {
            setIsSubmitted(false);
            setEmail("");
          }, 300);
        }, 2000);
      } else {
        alert("Failed to join. Make sure Notion environment variables are set!");
      }
    } catch (error) {
      alert("An error occurred while joining the waitlist.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col min-h-screen justify-center items-center bg-zinc-50 font-sans dark:bg-black overflow-hidden">
      <Ripple 
        mainCircleOpacity={0.24} 
        numCircles={8} 
        mainCircleSize={150}
        className="-translate-y-[10vh]"
      />
      <main className="flex w-full max-w-3xl flex-col items-center gap-8 px-16 relative z-10 -translate-y-[10vh]">

        <motion.p 
          className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-semibold ">AKAIV</span>
        </motion.p>
        <motion.div 
          className="flex flex-col items-center gap-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="max-w-md text-4xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Timeless interfaces.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            For founders building the future.
          </p>
        </motion.div>
        <motion.div 
          className="flex flex-col gap-4 font-medium sm:flex-row mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            className="flex h-11 w-full items-center justify-center rounded-[12px] bg-[#1c1c1c] border border-[#3e3e3e]/80 px-6 text-[15px] text-[#ededed] transition-all hover:border-zinc-500 hover:shadow-[0_0_15px_rgba(255,255,255,0.1),0_1px_0_0_rgba(255,255,255,0.08)_inset,0_1px_2px_0_rgba(0,0,0,0.5)] shadow-[0_1px_0_0_rgba(255,255,255,0.08)_inset,0_1px_2px_0_rgba(0,0,0,0.5)] active:scale-[0.97] md:w-auto cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            Join Waitlist
          </button>
        </motion.div>

      </main>

      {/* Waitlist Modal */}
      {isModalOpen && (
        <div 
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 ${isClosing ? 'animate-backdrop-leave' : 'animate-backdrop-enter'}`}
          onClick={closeModal}
        >
          <div 
            className={`relative w-full max-w-lg overflow-hidden rounded-2xl bg-white p-6 shadow-2xl sm:my-8 dark:bg-[#1c1c1c] dark:border dark:border-[#3e3e3e]/80 shadow-[0_0_40px_rgba(0,0,0,0.1)] dark:shadow-[0_0_40px_rgba(0,0,0,0.3)] ${isClosing ? 'animate-modal-poof' : 'animate-modal-enter'}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute right-4 top-4">
              <button
                type="button"
                className="text-zinc-400 hover:text-zinc-500 focus:outline-none dark:hover:text-zinc-300 transition-colors cursor-pointer"
                onClick={closeModal}
              >
                <span className="sr-only">Close</span>
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="sm:flex sm:items-start pl-2 pr-2 pt-2 pb-1">
              <div className="text-center sm:text-left w-full">
                <h3 className="text-xl font-medium tracking-tight text-zinc-900 dark:text-zinc-100" id="modal-title">
                  Get early access
                </h3>
                <div className="mt-1">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Be the first to know when we launch.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="mt-6 rounded-xl bg-green-50 p-4 dark:bg-green-500/10 dark:border dark:border-green-500/20">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-green-500 dark:text-green-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-green-800 dark:text-green-300">You're on the list!</h3>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 sm:flex sm:items-center">
                    <div className="w-full sm:max-w-md">
                      <label htmlFor="email" className="sr-only">Email</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        className="block w-full rounded-lg border-0 py-2.5 px-4 text-zinc-900 shadow-sm ring-1 ring-inset ring-zinc-200 placeholder:text-zinc-500 focus:ring-2 focus:ring-inset focus:ring-zinc-900 sm:text-sm sm:leading-6 dark:bg-[#151515] dark:text-zinc-100 dark:ring-[#3e3e3e]/80 dark:placeholder:text-zinc-500 dark:focus:ring-zinc-400 transition-all outline-none"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="mt-3 sm:mt-0 sm:ml-3 flex h-11 w-full sm:w-auto items-center justify-center rounded-[12px] bg-black text-white dark:bg-white dark:text-black px-6 text-[15px] font-semibold transition-all hover:bg-zinc-800 dark:hover:bg-zinc-200 shadow-sm active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {isLoading ? "Submitting..." : "Subscribe"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
