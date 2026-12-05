// VALP Town settings.
// The publishable key is designed to be used in web pages, so it is safe to keep here.
// NEVER put the secret / service_role key or the database password in this file.
window.VALP_CONFIG = {
  supabaseUrl: 'https://ifsplqytstxcsxczkyid.supabase.co',
  supabaseKey: 'sb_publishable_oTQVxFHZUt7or0g37CxFrw_pE-Tn4HI',
  // Members never see this: it is only used to make hidden internal login ids.
  loginDomain: 'users.valp.town',
  // Fill in once the site is online, so passcode messages include the link.
  siteUrl: 'https://gudtjr8989.github.io/valp-town/'
};
