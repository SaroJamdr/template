import { lazy } from 'react';
import { createBrowserRouter, Navigate, Outlet, RouteObject, useLocation, useSearchParams } from 'react-router-dom';
import { useSession } from 'modelence/client';

// For guest-only routes (login, signup) - redirects to home if already logged in
function GuestRoute() {
  const { user } = useSession();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const encodedRedirect = searchParams.get('_redirect');
  const redirect = encodedRedirect ? decodeURIComponent(encodedRedirect) : '/';

  if (user) {
    return <Navigate to={redirect} state={{ from: location }} replace />;
  }

  return <Outlet />;
}

// For protected routes - redirects to login if not authenticated
function PrivateRoute() {
  const { user } = useSession();
  const location = useLocation();

  if (!user) {
    const fullPath = location.pathname + location.search;
    return (
      <Navigate
        to={`/login?_redirect=${encodeURIComponent(fullPath)}`}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}

// Public routes (no auth required)
const publicRoutes: RouteObject[] = [
  {
    path: '/',
    Component: lazy(() => import('./pages/HomePage'))
  },
  {
    path: '/about',
    Component: lazy(() => import('./pages/AboutPage'))
  },
  {
    path: '/services',
    Component: lazy(() => import('./pages/ServicesPage'))
  },
  {
    path: '/services/:slug',
    Component: lazy(() => import('./pages/ServiceDetailPage'))
  },
  {
    path: '/blog',
    Component: lazy(() => import('./pages/BlogPage'))
  },
  {
    path: '/blog/:slug',
    Component: lazy(() => import('./pages/BlogPostPage'))
  },
  {
    path: '/gallery',
    Component: lazy(() => import('./pages/GalleryPage'))
  },
  {
    path: '/testimonials',
    Component: lazy(() => import('./pages/TestimonialsPage'))
  },
  {
    path: '/contact',
    Component: lazy(() => import('./pages/ContactPage'))
  },
  {
    path: '/appointment',
    Component: lazy(() => import('./pages/AppointmentPage'))
  },
  {
    path: '/terms',
    Component: lazy(() => import('./pages/TermsPage'))
  },
  {
    path: '/logout',
    Component: lazy(() => import('./pages/LogoutPage'))
  },
  {
    path: '*',
    Component: lazy(() => import('./pages/NotFoundPage'))
  }
];

// Guest routes (redirect to home if already logged in)
const guestRoutes: RouteObject[] = [
  {
    path: '/login',
    Component: lazy(() => import('./pages/LoginPage'))
  },
  {
    path: '/signup',
    Component: lazy(() => import('./pages/SignupPage'))
  }
];

// Private routes (redirect to login if not authenticated)
const privateRoutes: RouteObject[] = [
  {
    path: '/admin',
    Component: lazy(() => import('./pages/admin/AdminDashboard'))
  },
  {
    path: '/admin/appointments',
    Component: lazy(() => import('./pages/admin/AdminAppointments'))
  },
  {
    path: '/admin/messages',
    Component: lazy(() => import('./pages/admin/AdminMessages'))
  },
  {
    path: '/admin/services',
    Component: lazy(() => import('./pages/admin/AdminServices'))
  },
  {
    path: '/admin/services/new',
    Component: lazy(() => import('./pages/admin/AdminServices'))
  },
  {
    path: '/admin/testimonials',
    Component: lazy(() => import('./pages/admin/AdminTestimonials'))
  },
  {
    path: '/admin/blog',
    Component: lazy(() => import('./pages/admin/AdminBlog'))
  },
  {
    path: '/admin/blog/new',
    Component: lazy(() => import('./pages/admin/AdminBlog'))
  },
  {
    path: '/admin/gallery',
    Component: lazy(() => import('./pages/admin/AdminDashboard'))
  }
];

export const router = createBrowserRouter([
  ...publicRoutes,
  {
    Component: GuestRoute,
    children: guestRoutes
  },
  {
    Component: PrivateRoute,
    children: privateRoutes
  }
]);
