
import { PlaceItem } from './types';

export const PLACES_DATA: PlaceItem[] = [
  {
    id: 'edu-1',
    name: 'আমিনপুর আয়েন উদ্দিন উচ্চ বিদ্যালয়',
    type: 'স্কুল',
    category: 'education',
    rating: 4.8,
    distance: '০.৫ কিমি',
    image: 'https://upload.wikimedia.org/wikipedia/commons/2/25/%E0%A6%86%E0%A6%AE%E0%A6%BF%E0%A6%A8%E0%A6%AA%E0%A7%81%E0%A6%B0_%E0%A6%86%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%A8_%E0%A6%89%E0%A6%A6%E0%A7%8D%E0%A6%A6%E0%A6%BF%E0%A6%A8_%E0%A6%89%E0%A6%9A%E0%A7%8D%E0%A6%9A_%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A6%AF%E0%A6%BC_-_%E0%A6%AE%E0%A7%80%E0%A6%B0_%E0%A6%B0%E0%A6%BE%E0%A6%AC%E0%A7%8D%E0%A6%AC%E0%A6%BF_%E0%A6%B9%E0%A7%8B%E0%A6%B8%E0%A7%87%E0%A6%A8.jpg',
    address: 'ডাকঘর: আমিনপুর, উপজেলা: বেড়া, জেলা: পাবনা',
    description: 'আমিনপুর আয়েন উদ্দিন উচ্চ বিদ্যালয় পাবনা জেলার বেড়া উপজেলার আমিনপুর থানায় অবস্থিত একটি ঐতিহ্যবাহী শিক্ষা প্রতিষ্ঠান। ১৯৫৪ সালে প্রতিষ্ঠিত এই বিদ্যালয়টি দীর্ঘকাল ধরে এলাকায় শিক্ষার আলো ছড়িয়ে আসছে। এটি একটি সহ-শিক্ষা কার্যক্রম সম্পন্ন মাধ্যমিক বিদ্যালয় যার ইআইআইএন (EIIN) নম্বর ১২৫৩৪৫। বিদ্যালয়টি তার একাডেমিক ফলাফল এবং শৃঙ্খলার জন্য স্থানীয়ভাবে সুপরিচিত।',
    phone: '+8801700000000',
    gallery: [
      'https://picsum.photos/seed/sch1/800/450',
      'https://picsum.photos/seed/sch2/800/450'
    ],
    coordinates: { lat: 23.9452, lng: 89.6542 }
  },
  {
    id: 'union-1',
    name: 'জাতসাখিনী ইউনিয়ন পরিষদ',
    type: 'ইউনিয়ন পরিষদ',
    category: 'union',
    rating: 4.6,
    distance: '১.০ কিমি',
    image: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=800&q=80',
    address: 'নগরবাড়ী ঘাট রোড, আমিনপুর',
    description: 'জাতসাখিনী ইউনিয়ন পরিষদ আমিনপুর থানার একটি গুরুত্বপূর্ণ প্রশাসনিক কেন্দ্র। স্থানীয় নাগরিকদের জন্ম নিবন্ধন, ওয়ারিশান সনদ এবং বিভিন্ন সামাজিক নিরাপত্তা সেবা নিশ্চিত করতে এই পরিষদ নিরলস কাজ করে যাচ্ছে।',
    phone: '+8801800000000',
    gallery: ['https://picsum.photos/seed/up1/800/450'],
    coordinates: { lat: 23.9430, lng: 89.6520 }
  },
  {
    id: 'service-1',
    name: 'আমিনপুর মডেল থানা',
    type: 'নিরাপত্তা সেবা',
    category: 'services',
    rating: 4.7,
    distance: '০.৩ কিমি',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
    address: 'আমিনপুর বাজার, পাবনা',
    description: 'এলাকার শান্তি-শৃঙ্খলা রক্ষা এবং জনগণের জানমালের নিরাপত্তা বিধানে আমিনপুর থানা সদা জাগ্রত। আইনি সহায়তা এবং জরুরি সেবা পেতে এই থানার সাথে যোগাযোগ করুন।',
    phone: '+8801320000000',
    gallery: ['https://picsum.photos/seed/pol1/800/450'],
    coordinates: { lat: 23.9450, lng: 89.6550 }
  },
  {
    id: 'place-1',
    name: 'পদ্মা নদীর পাড়',
    type: 'দর্শনীয় স্থান',
    category: 'places',
    rating: 4.9,
    distance: '২.৫ কিমি',
    image: 'https://images.unsplash.com/photo-1590483736622-39da8af75bba?auto=format&fit=crop&w=800&q=80',
    address: 'বাঁধ রোড, আমিনপুর',
    description: 'পদ্মা নদীর মোহনীয় সৌন্দর্য উপভোগ করার সেরা জায়গা। সূর্যাস্ত দেখা এবং শান্ত বিকেলে ভ্রমণের জন্য এটি একদম উপযুক্ত স্থান।',
    gallery: [
      'https://picsum.photos/seed/riv1/800/450',
      'https://picsum.photos/seed/riv2/800/450'
    ],
    coordinates: { lat: 23.9500, lng: 89.6600 }
  },
  {
    id: 'service-2',
    name: 'আমিনপুর উপ-স্বাস্থ্য কেন্দ্র',
    type: 'স্বাস্থ্য সেবা',
    category: 'services',
    rating: 4.4,
    distance: '১.৫ কিমি',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    address: 'মাঝগ্রাম রোড, আমিনপুর',
    description: 'স্থানীয় জনগণের প্রাথমিক স্বাস্থ্যসেবা নিশ্চিত করতে এই কেন্দ্রটি কাজ করে। এখানে বিনামূল্যে পরামর্শ এবং সাধারণ ঔষধ প্রদান করা হয়।',
    gallery: ['https://picsum.photos/seed/med1/800/450'],
    coordinates: { lat: 23.9470, lng: 89.6570 }
  }
];
