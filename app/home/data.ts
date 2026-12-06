import type { Locale } from "../translations";
import type { HomeLocale } from "./types";
import { tr } from "./tr";
import { en } from "./en";
import { de } from "./de";
import { es } from "./es";

/* Dilden bağımsız kısım: konu anahtarı, rengi, hikâyelerin yazarı ve görseli. Sıra, dil dosyalarındaki sırayla aynıdır. */
export const categories = [
  { key: "psikoloji", color: "#5B5FB5", stories: [
    { author: "V.S. Ramachandran", image: "/stories/01.webp" },
    { author: "Daniel Kahneman", image: "/stories/02.webp" },
    { author: "Carol Dweck", image: "/stories/03.webp" },
  ] },
  { key: "felsefe", color: "#5B5FB5", stories: [
    { author: "Don Miguel Ruiz", image: "/stories/04.webp" },
    { author: "Marcus Aurelius", image: "/stories/05.webp" },
    { author: "Epiktetos", image: "/stories/06.webp" },
  ] },
  { key: "finans", color: "#2F7D5B", stories: [
    { author: "Michael Lewis", image: "/stories/07.webp" },
    { author: "Morgan Housel", image: "/stories/08.webp" },
    { author: "George S. Clason", image: "/stories/09.webp" },
  ] },
  { key: "liderlik", color: "#A5623A", stories: [
    { author: "Amy Edmondson", image: "/stories/10.webp" },
    { author: "Simon Sinek", image: "/stories/11.webp" },
    { author: "L. David Marquet", image: "/stories/12.webp" },
  ] },
  { key: "tarih", color: "#A5623A", stories: [
    { author: "Laura Hillenbrand", image: "/stories/13.webp" },
    { author: "Yuval Noah Harari", image: "/stories/14.webp" },
    { author: "Alfred Lansing", image: "/stories/15.webp" },
  ] },
  { key: "bilim", color: "#8650A8", stories: [
    { author: "Nicholas Carr", image: "/stories/16.webp" },
    { author: "Richard Feynman", image: "/stories/17.webp" },
    { author: "Carl Sagan", image: "/stories/18.webp" },
  ] },
  { key: "saglik", color: "#C0507A", stories: [
    { author: "Atul Gawande", image: "/stories/19.webp" },
    { author: "John J. Ratey", image: "/stories/20.webp" },
    { author: "Atul Gawande", image: "/stories/21.webp" },
  ] },
  { key: "iletisim", color: "#1F7FA8", stories: [
    { author: "Marshall B. Rosenberg", image: "/stories/22.webp" },
    { author: "Chris Voss", image: "/stories/23.webp" },
    { author: "Dale Carnegie", image: "/stories/24.webp" },
  ] },
  { key: "verimlilik", color: "#4C5B7A", stories: [
    { author: "Daniel Pink", image: "/stories/25.webp" },
    { author: "Cal Newport", image: "/stories/26.webp" },
    { author: "David Allen", image: "/stories/27.webp" },
  ] },
  { key: "gelisim", color: "#2F7D5B", stories: [
    { author: "Paulo Coelho", image: "/stories/28.webp" },
    { author: "James Clear", image: "/stories/29.webp" },
    { author: "Randy Pausch", image: "/stories/30.webp" },
  ] },
] as const;

/* Hero'da sırayla dönen hikâyeler: [konu sırası, hikâye sırası] */
export const heroPicks = [[4, 0], [2, 1], [5, 1], [8, 1], [9, 1]] as const;

/* "Albor'la bir gün" bölümündeki günün hikâyesi */
export const dayPick = [0, 1] as const;

/* "Dört kart" bölümündeki örnek hikâye */
export const endPick = [1, 0] as const;

export const homeLocales: Record<Locale, HomeLocale> = { tr, en, de, es };
