import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MainLayout } from '@/components/layout/MainLayout';
import { SEO } from '@/components/SEO';
import { Presets } from '@/sdk';
import { PRESET_FEATURES } from '@/sdk/presets';
import { useStablecoinSDK } from '@/hooks/useStablecoinSDK';
import { StablecoinCreateForm } from '@/components/stablecoin/CreateForm';
import { StablecoinDashboard } from '@/components/stablecoin/Dashboard';

const StablecoinAdmin = () => {
  const sdk = useStablecoinSDK();

  return (
    <MainLayout>
      <SEO title="Stablecoin Admin — Solana Stablecoin Standard" description="Create and manage stablecoins on Solana using the SSS SDK" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 mt-14">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-foreground">
              Solana Stablecoin Standard
            </h1>
            <p className="text-muted-foreground mt-1">
              Create, configure, and manage stablecoins using Token-2022 extensions.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!sdk.tokenInfo ? (
              <motion.div key="create" exit={{ opacity: 0, x: -20 }}>
                <StablecoinCreateForm
                  onSubmit={sdk.createToken}
                  loading={sdk.loading}
                />
              </motion.div>
            ) : (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <StablecoinDashboard sdk={sdk} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default StablecoinAdmin;
