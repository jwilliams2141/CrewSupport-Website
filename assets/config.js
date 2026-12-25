/*
  CREW SUPPORT — SITE SETTINGS
  This is the only file you need to edit for day-to-day updates.
  After editing, commit and push to GitHub; the site updates in about a minute.
*/
window.CS = {

  // ---- App store links ----
  appStore: 'https://apps.apple.com/us/app/crew-support/id1616109108',
  googlePlay: '',            // paste the Google Play link here when Android goes live

  // ---- Contact ----
  supportEmail: 'support@crewsupport.net',          // e.g. 'support@crewsupport.net' (shown on the Contact page)

  // Contact form: paste the form endpoint from Formspree (https://formspree.io)
  // or your Brevo form's action URL. Leave empty and the form shows a setup notice.
  contactAction: 'https://ea392a55.sibforms.com/serve/MUIFAGA3zLrQ6hxOTZFthuy4nISzzyhbdyA2gCO7LClAqkhSW0WozD8G0JbHpvT77nLFSw6ZA8rpUcekSWRuWuMK5daseZasf9QfRlfyEyzqMeQjptY7d3DWwQe2zkxxXTIOIX1BCHbEyaSuKxPpEc_2y0CW-TCqFSzEkVPfENdNk8f5NQDN-m5WVjJ-aKZxAqDI12qflizWr9LYKQ==',   // your Brevo contact form

  // Newsletter signup (footer on every page): your Brevo form's action URL.
  // In Brevo: Contacts > Forms > your form > Share > "Embed" and copy the
  // URL inside action="..." (it looks like https://xxxx.sibforms.com/serve/...).
  newsletterAction: 'https://ea392a55.sibforms.com/serve/MUIFAK9f_F97ODlXRC5wM-mbWEuyjo2QwkMnzGZHmXHWOxj_tXVepmwCBrZXaNQ35Ss6kHt6-wyuB6IglC5BxqbaShZdD5_0b7v9VJysNlyIsxl8kpP6a_oIPT0JhXFrwWKoCjQ5pJESb9FBIYHIY1Rdbm3-0E-b-0NNopJQaIXdvGeHmcAAK_aiYdtIYZ7VetRAJoijtpFKyE0nbg==',   // your Brevo signup list

  // ---- Tutorial videos ----
  // Upload each video to YouTube (Unlisted is fine) and paste its ID:
  // for https://www.youtube.com/watch?v=AbC123xyz the ID is 'AbC123xyz'.
  // Or host a video on the site itself: put the .mp4 in the videos/ folder and use
  // src: 'videos/name.mp4' (plus poster: 'videos/name.jpg' for the thumbnail).
  // Videos with no ID and no src show as "Coming soon".
  // topic: 'start' | 'operators' | 'crew'
  videos: [
    { id: '', src: 'videos/create-account.mp4', poster: 'videos/create-account.jpg', topic: 'start', title: 'Download Crew Support and create your account', blurb: 'Sign in with Apple, Google, email or phone, choose your role and submit your profile for review.' },
    { id: '', src: 'videos/location-privacy.mp4', poster: 'videos/location-privacy.jpg', topic: 'start', title: 'Location, distance and privacy', blurb: 'How distance shows up when you create a trip or search crew, and what other members can see.' },
    { id: '', src: 'videos/connections-favorites.mp4', poster: 'videos/connections-favorites.jpg', topic: 'start', title: 'Connections and favorites', blurb: 'Send and accept friend requests, add favorites, and search only your favorites by distance and availability.' },
    { id: '', src: 'videos/multiple-roles.mp4', poster: 'videos/multiple-roles.jpg', topic: 'operators', title: 'Create a trip for multiple roles', blurb: 'Set requirements and a day rate for each seat, keep every role on one trip card, and add crew from a profile later.' },
    { id: '', src: 'videos/invite-network.mp4', poster: 'videos/invite-network.jpg', topic: 'operators', title: 'Invite crew from your network', blurb: 'Crew a trip from your own connections only, filtered by the type rating you need.' },
    { id: '', src: 'videos/one-seat-multiple.mp4', poster: 'videos/one-seat-multiple.jpg', topic: 'operators', title: 'Offer one seat to multiple contractors', blurb: 'Send one seat to several qualified crew, then choose from everyone who accepts.' },
    { id: '', src: 'videos/augmented-crew.mp4', poster: 'videos/augmented-crew.jpg', topic: 'operators', title: 'Offer multiple seats for an augmented crew', blurb: 'Open a second seat for the same role on a long-range trip, and track each seat on one trip card.' },
    { id: '', src: 'videos/add-crew.mp4', poster: 'videos/add-crew.jpg', topic: 'operators', title: 'Add crew to an existing trip', blurb: 'Add from your network or the whole database, keep every role on one trip card, and message everyone at once.' },
    { id: '', src: 'videos/crew-profile.mp4', poster: 'videos/crew-profile.jpg', topic: 'crew', title: 'Build your crew profile', blurb: 'Type ratings, flight time, training, languages and preferences. Your minimum rate stays private.' },
    { id: '', src: 'videos/availability.mp4', poster: 'videos/availability.jpg', topic: 'crew', title: 'Manage your availability', blurb: 'Edit or add availability windows, choose your nearest airport, and show your calendar to operators.' },
    { id: '', src: 'videos/respond-requests.mp4', poster: 'videos/respond-requests.jpg', topic: 'crew', title: 'Accept, decline or negotiate trip requests', blurb: 'Open a request, check the operator, and accept, decline or propose a new day rate.' }
  ],

  // ---- Announcements (Updates page + home page) ----
  // Newest first. date format: 'YYYY-MM-DD'
  updates: [
    { date: '2026-12-22', title: 'Crew Support is now on the App Store',
      body: 'The iPhone app is live. Download it, create your profile, and we will review your account personally before it is switched on.' },
    { date: '2026-12-22', title: 'Android is coming soon',
      body: 'The Android app is in final review for Google Play. Subscribe on this page and we will tell you the day it is live.' }
  ]
};
