/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  priceInfo?: string;
  imageUrl: string;
  isPopular?: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  role: string;
  avatarUrl?: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  title: string;
  category: string;
  description: string;
}
