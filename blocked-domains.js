// Configuration file for blocked domains
// Add or remove domains from this list to customize blocking

const blockedDomains = [
  // Social Media
  'facebook.com',
  'fb.com',
  'instagram.com',
  'twitter.com',
  'x.com',
  'tiktok.com',
  'reddit.com',
  'discord.com',
  'telegram.org',
  'whatsapp.com',
  'snapchat.com',
  'pinterest.com',
  'linkedin.com',
  'tumblr.com',
  
  // Video/Entertainment
  'youtube.com',
  'twitch.tv',
  'netflix.com',
  'spotify.com',
  
  // Shopping
  'amazon.com',
  'ebay.com',
  
  // Information/Development
  'wikipedia.org',
  'stackoverflow.com',
  'github.com',
  'gitlab.com',
  'bitbucket.org',
  
  // Add your custom domains here
  // 'example.com',
  // 'another-site.com'
];

// Function to check if a URL is blocked
function isBlocked(url) {
  try {
    const urlObj = new URL(url);
    const domain = urlObj.hostname.toLowerCase();
    
    return blockedDomains.some(blockedDomain => 
      domain === blockedDomain || domain.endsWith('.' + blockedDomain)
    );
  } catch (error) {
    console.error('Error parsing URL:', error);
    return false;
  }
}

// Function to add a domain to the blocked list
function addBlockedDomain(domain) {
  const cleanDomain = domain.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
  if (!blockedDomains.includes(cleanDomain)) {
    blockedDomains.push(cleanDomain);
    console.log(`Added ${cleanDomain} to blocked domains`);
  }
}

// Function to remove a domain from the blocked list
function removeBlockedDomain(domain) {
  const cleanDomain = domain.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
  const index = blockedDomains.indexOf(cleanDomain);
  if (index > -1) {
    blockedDomains.splice(index, 1);
    console.log(`Removed ${cleanDomain} from blocked domains`);
  }
}

// Function to get all blocked domains
function getBlockedDomains() {
  return [...blockedDomains];
}

module.exports = {
  blockedDomains,
  isBlocked,
  addBlockedDomain,
  removeBlockedDomain,
  getBlockedDomains
}; 