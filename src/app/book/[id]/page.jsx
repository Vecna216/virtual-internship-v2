/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect, use } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { Open } from "@/features/modal/modalSlice";
import { auth, db } from "@/components/Firebase";
import { onAuthStateChanged } from "firebase/auth";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import Searchbar from "@/components/searchbar";
import { CiStar, CiClock2 } from "react-icons/ci";
import { FaMicrophone, FaReadme } from "react-icons/fa";
import { HiLightBulb } from "react-icons/hi";
import BookmarkToggle from "@/components/Bookmark";
import BookHighlightSkeleton from "@/components/BookHighlightSkeleton";
import Link from "next/link";

export default function BookDetailsPage({ params }) {
  const { id } = use(params);
  const dispatch = useDispatch();
  const router = useRouter();

  const [book, setBook] = useState(null);
  const [duration, setDuration] = useState(null);
  const [user, setUser] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [checkingSub, setCheckingSub] = useState(true);

  useEffect(() => {
    async function fetchBook() {
      const res = await fetch(
        `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`
      );
      const data = await res.json();
      setBook(data);
    }
    fetchBook();
  }, [id]);

  useEffect(() => {
    let unsubscribeSub = null;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (unsubscribeSub) {
        unsubscribeSub();
        unsubscribeSub = null;
      }

      if (currentUser) {
        setCheckingSub(true);
        const subsRef = collection(
          db,
          "customers",
          currentUser.uid,
          "subscriptions"
        );
        const q = query(subsRef, where("status", "in", ["trialing", "active"]));

        unsubscribeSub = onSnapshot(
          q,
          (snapshot) => {
            setIsSubscribed(!snapshot.empty);
            setCheckingSub(false);
          },
          (error) => {
            console.error("Error checking subscription:", error);
            setIsSubscribed(false);
            setCheckingSub(false);
          }
        );
      } else {
        setIsSubscribed(false);
        setCheckingSub(false);
      }
    });

    return () => {
      unsubscribeAuth();
      if (unsubscribeSub) unsubscribeSub();
    };
  }, []);

  const handleLoadedMetadata = (e) => {
    const seconds = e.target.duration;
    if (!isNaN(seconds)) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      setDuration(
        `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
      );
    }
  };

  const handleAuthCheck = (e) => {
    e.preventDefault();

    if (!user) {
      dispatch(Open());
      return;
    }

    if (checkingSub) return;

    if (isSubscribed || !book.subscriptionRequired) {
      router.push(`/player/${id}`);
    } else {
      router.push("/choose-plan");
    }
  };

  if (!book) return <BookHighlightSkeleton />;

  return (
    <div className="relative flex flex-col ml-0 w-full md:ml-50 md:w-[calc(100%-200px)] transition-all duration-300">
      <Searchbar />
      <div className="max-w-267.5 w-full mx-auto px-6">
        {book.audioLink && (
          <audio
            src={book.audioLink}
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
          />
        )}
        <div className="py-10 w-full">
          <div className="flex gap-4">
            <div className="w-full">
              <div className="text-[32px] font-semibold text-brand-navy mb-4">
                {book.title} {book.subscriptionRequired && "(Premium)"}
              </div>
              <div className="font-semibold text-brand-navy mb-4">
                {book.author}
              </div>
              <div className="text-xl font-light text-brand-navy mb-4">
                {book.subTitle}
              </div>
              <div className="border-y border-[#e1e7ea] py-4 mb-6">
                <div className="flex flex-wrap max-w-100 gap-y-3">
                  <div className="flex items-center w-1/2 text-brand-navy font-medium text-sm">
                    <CiStar className="h-6 w-6 mr-1" />
                    <span className="mr-1">{book.averageRating}</span>
                    <span>({book.totalRating} ratings)</span>
                  </div>
                  <div className="flex items-center w-1/2 text-brand-navy font-medium text-sm">
                    <CiClock2 className="h-6 w-6 mr-1" />
                    <span>{duration || "--:--"}</span>
                  </div>
                  <div className="flex items-center w-1/2 text-brand-navy font-medium text-sm">
                    <FaMicrophone className="h-6 w-6 mr-1" />
                    <div>{book.type}</div>
                  </div>
                  <div className="flex items-center w-1/2 text-brand-navy font-medium text-sm">
                    <HiLightBulb className="h-6 w-6 mr-1" />
                    <div>{book.keyIdeas} Key ideas</div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 mb-6">
                <Link
                  href={`/player/${id}`}
                  onClick={handleAuthCheck}
                  className="flex items-center justify-center w-36 h-12 bg-brand-navy text-white text-base rounded cursor-pointer gap-2 transition-opacity duration-200 hover:opacity-80"
                >
                  <FaReadme />
                  <div>Read</div>
                </Link>
                <Link
                  href={`/player/${id}`}
                  onClick={handleAuthCheck}
                  className="flex items-center justify-center w-36 h-12 bg-brand-navy text-white text-base rounded cursor-pointer gap-2 transition-opacity duration-200 hover:opacity-80"
                >
                  <FaMicrophone />
                  <div>Listen</div>
                </Link>
              </div>
              <div className="mb-10">
                <BookmarkToggle />
              </div>
              <div className="text-lg text-brand-navy mb-4 font-semibold">
                What&apos;s it about?
              </div>
              <div className="flex flex-wrap gap-4 mb-4">
                {book.tags?.map((tag, index) => (
                  <div
                    key={index}
                    className="bg-footer-light px-4 h-12 flex items-center cursor-not-allowed text-brand-navy font-medium rounded"
                  >
                    {tag}
                  </div>
                ))}
              </div>
              <div className="leading-normal text-brand-navy mb-6">
                {book.bookDescription}
              </div>
              <div className="text-lg font-semibold text-brand-navy mb-4">
                About the author
              </div>
              <div className="leading-normal text-brand-navy">
                {book.authorDescription}
              </div>
            </div>
            <div>
              <figure className="w-75 h-75 min-w-75">
                <img src={book.imageLink} alt={book.title} />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
