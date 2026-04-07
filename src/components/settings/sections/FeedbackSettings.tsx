import { useState, useEffect } from "react";
import FeedbackApp from "@/components/apps/FeedbackApp";
import SkeletonWrapper from "@/components/system/SkeletonWrapper";
import FeedbackSkeleton from "./FeedbackSkeleton";

export default function FeedbackSettings() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SkeletonWrapper isLoading={loading} skeleton={<FeedbackSkeleton />}>
      <FeedbackApp />
    </SkeletonWrapper>
  );
}
