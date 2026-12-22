/* =====================================================================
   এই ফাইলটিই প্রতিটি বিয়ের জন্য বদলাতে হবে। / CHANGE ONLY THIS FILE FOR EACH WEDDING.
   Replace the text between the quote marks. Lines marked REPLACE are samples.
   ===================================================================== */
const W = {
  groom: 'রিয়াদ', bride: 'আইমুন',
  date: '2027-07-23T13:00:00+06:00',          // countdown target (Bangladesh time)
  dateText: '২৩ জুলাই ২০২৭, শুক্রবার',
  venue: 'মজুমদার বাড়ি, কৃষ্ণপুর, লাকসাম, কুমিল্লা',
  mapLink: 'https://maps.app.goo.gl/LrZdAWGKF3ihH5hs5',                                // PASTE your Google Maps share link here (optional)
  mapQuery: 'Cumilla, Bangladesh',            // used only if mapLink is empty: address or "lat,lng"
  groomParents: 'মোঃ [সিরাজুল ইসলাম] ও [পিয়ারা বেগম]-এর ছেলে',   // REPLACE
  brideParents: 'মোঃ [সাফায়েতুল্লাহ মজুমদার] ও [জোৎস্না বেগম]-এর মেয়ে',   // REPLACE
  message: 'পরম করুণাময়ের অশেষ রহমতে আমরা নতুন জীবনে পা রাখতে যাচ্ছি। আপনার উপস্থিতি ও দোয়া আমাদের আনন্দ পূর্ণ করবে।',
  families: 'আমন্ত্রণে: উভয় পরিবার',          // REPLACE with parents' names
  events: [ // [name, start, date, time, drawing, line, venue, mapLink] : REPLACE samples.
    // venue and mapLink (the last two) are optional: leave them out to use the main venue/map above.
    // Example with its own place: ['রিসেপশন','2027-07-24T19:00','২৪ জুলাই, শনিবার','সন্ধ্যা ৭টা','reception','লাইন'],
    ['গায়ে হলুদ','2027-07-22T22:00','২২ জুলাই, বৃহস্পতিবার','রাত ১০টা','haldi','হলুদ রঙে সেজে চলে আসুন।','মজুমদার বাড়ি, কৃষ্ণপুর, লাকসাম','https://maps.app.goo.gl/LrZdAWGKF3ihH5hs5'],
    ['মেহেদি','2027-07-22T18:00','২২ জুলাই, বৃহস্পতিবার','সন্ধ্যা ৬টা','mehendi','হাতে মেহেদি, সাথে গান আর আড্ডা।','মজুমদার বাড়ি, কৃষ্ণপুর, লাকসাম','https://maps.app.goo.gl/LrZdAWGKF3ihH5hs5'],
    ['আকদ','2027-07-23T13:00','২৩ জুলাই, শুক্রবার','দুপুর ১টা','akd','তিন কবুলে শুরু নতুন জীবন, দোয়া করবেন।','মজুমদার বাড়ি, কৃষ্ণপুর, লাকসাম','https://maps.app.goo.gl/LrZdAWGKF3ihH5hs5'],
    ['বৌভাত','2027-07-25T13:00','২৫ জুলাই, রবিবার','দুপুর ১টা','boubhat','পেট খালি রেখে আসবেন!','সাহেব বাড়ি, জিয়াপুর, কুমিল্লা','https://maps.app.goo.gl/ESM3QKZX4QK3MXcP8']
  ],
  music: {                                    // put your song at music/song.mp3
    file: 'music/song.mp3',
    title: 'Dekhha Tenu', artist: 'Mohammad Faiz', film: 'Mr And Mrs Mahi'  // REPLACE
  },
  phone: '+8801725465663',                    // REPLACE
  email: 'master.reyad@gmail.com',            // REPLACE (RSVP goes here)
};
W.couple = `${W.groom} ও ${W.bride}`;
