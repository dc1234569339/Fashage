export const getOptimizedImagePath = (imagePath) => {
    // We use a quality setting (e.g., 75) as the transformation trigger.
    // The options are separated by a forward slash (/)
    return `/cdn-cgi/image/format=auto/${imagePath}`;
};