import { collection, getDocs, limit, query } from "firebase/firestore";
import { db } from "@/config/firebase";
import EventDetailClient from "./EventDetailClient";

export async function generateStaticParams() {
  try {
    const eventsQuery = query(collection(db, "events"), limit(500));
    const snapshot = await getDocs(eventsQuery);

    const params = snapshot.docs.map((doc) => ({ id: String(doc.id) }));
    return params.length > 0 ? params : [{ id: "index" }];
  } catch (error) {
    console.warn("[event/generateStaticParams] Fallback:", error.message);
    return [{ id: "index" }];
  }
}

export default function DetailEventPage() {
  return <EventDetailClient />;
}
