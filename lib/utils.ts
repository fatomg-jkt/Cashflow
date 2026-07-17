import { clsx, type ClassValue } from 'clsx'; import { twMerge } from 'tailwind-merge';
export const cn=(...inputs:ClassValue[])=>twMerge(clsx(inputs));
export const rupiah=(value:number)=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);
export const shortRupiah=(value:number)=>value>=1e9?`Rp ${(value/1e9).toFixed(1)} M`:value>=1e6?`Rp ${(value/1e6).toFixed(0)} Jt`:rupiah(value);
