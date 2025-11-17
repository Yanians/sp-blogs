

 const galleryImages = require.context('../images/gallery', false, /\.jpg$/);

 const ImgGallery = (index:number) =>{
    const mod = galleryImages(`./cover_${index}.jpg`);
    return mod.default || mod; //return actual url
 } 

import { TitleArray, ImageDetails } from './__db';

export { ImgGallery, TitleArray, ImageDetails };

// export const dbImgProduct = index => `../../static/video-rental/images/movie_${index}.png`;

// export const dbImgAvatar = index => `../../static/mock-images/avatars/avatar_${index}.jpg`;
