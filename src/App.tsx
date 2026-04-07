import { lazy, Suspense } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { queryClient } from './shared/queryClient';
import { LoginComponent } from './features/auth/components/login';
import { AuthGuard } from './features/auth/guards/auth-guard';
import { AuthProvider } from './features/auth/providers/AuthProvider';

const ProductListPage = lazy(() => import('./features/products/pages/list/ProductListPage'));

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <ToastContainer />
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<AuthGuard />}>
                            <Route path="/" element={
                                <Suspense fallback={<div>Loading...</div>}>
                                    <ProductListPage />
                                </Suspense>
                            } />
                        </Route>

                        <Route path="/login" element={<LoginComponent />} />
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </QueryClientProvider>
    )
}
