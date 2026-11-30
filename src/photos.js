// Free-to-use stock photography. Local, custom photos with the same names take precedence.
// Source pages and photographer credits are listed in PHOTOS.md.
const cdn=(id,w=1600)=>'https://images.pexels.com/photos/'+id+'/pexels-photo-'+id+'.jpeg?auto=compress&cs=tinysrgb&fm=jpg&w='+w;
const backup=(name)=>'https://jormanbravo.com/demo-barberia/img/'+name;
export const photos={
 ritual:{url:cdn(7697490),backup:backup('hero-800.webp')},
 technique:{url:cdn(29570984,1200),backup:backup('hero-800.webp')},
 taper:{url:cdn(6487911,1200),backup:backup('hero-800.webp')},
 fade:{url:cdn(12074386,1200),backup:backup('hero-800.webp')},
 scissor:{url:cdn(27468018,1200),backup:backup('hero-800.webp')},
 chair:{url:cdn(7697709,1400),backup:backup('local-800.webp')}
};
