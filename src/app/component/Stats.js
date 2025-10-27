"use client";
import Link from "next/link";
import { Box, Typography, Button } from "@mui/material";
import { useLanguage } from "../hooks/useLanguage";
import ar from "../locales/ar.json";
import en from "../locales/en.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
export default function Stats() {
  const { language } = useLanguage();
  const t = language === "ar" ? ar : en;

  return (
    <Box component="section" sx={{ width: '95%', bgcolor: 'white', py: { xs: 8, sm: 10, md: 12 } }}>
      <Box sx={{ maxWidth: '1200px', mx: 'auto', px: { xs: 3, sm: 4 } }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 6, sm: 8, md: 10 } }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem', md: '1.8rem' }, fontWeight: 700, color: '#594534', mb: { xs: 2, sm: 3 }, fontFamily: 'var(--font-cairo)', lineHeight: 1.4 }}>
            {t.stats.title}
          </Typography>
          <Typography sx={{ fontSize: { xs: '0.9rem', sm: '1rem', md: '1.0625rem' }, color: 'rgba(89, 69, 52, 0.65)', maxWidth: '30rem', mx: 'auto', lineHeight: 1.7, px: 2 }}>
            {t.stats.subtitle}
          </Typography>
        </Box>
                    <Box
  sx={{
    display: 'flex',
    flexWrap: 'nowrap',          // يظلوا في نفس الصف
    gap: { xs: 2, sm: 3 },
    mb: { xs: 6, sm: 8, md: 10 },
    bgcolor: 'white',            // خلفية البوكس الكبير
    borderRadius: 3,              // الزوايا مدورة
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)', // شادو
    p: { xs: 1, sm: 2 },
  }}
>
  {/* Stat 1 */}
  <Box
    sx={{
      flex: '1 1 0',           // مساحة متساوية
      minWidth: 0,             // منع overflow
      textAlign: 'center',
      p: { xs: 2, sm: 4 },
      borderRight: '1px solid rgba(89, 69, 52, 0.08)',
    }}
  >
    <Typography sx={{ fontSize: { xs: '1.6rem', sm: '2.2rem', md: '2.5rem' }, fontWeight: 700, color: '#594534', mb: 1 }}>
      {t.stats.stat1Value}
    </Typography>
    <Typography sx={{ fontSize: { xs: '0.7rem', sm: '0.6rem', md: '0.8rem' }, fontWeight: 500, color: '#594534' }}>
      {t.stats.stat1Label}
    </Typography>
  </Box>

  {/* Stat 2 */}
  <Box
    sx={{
      flex: '1 1 0',
      minWidth: 0,
      textAlign: 'center',
      p: { xs: 2, sm: 4 },
      borderRight: '1px solid rgba(89, 69, 52, 0.08)',
    }}
  >
    <Typography sx={{ fontSize: { xs: '1.7rem', sm: '2.2rem', md: '2.8rem' }, fontWeight: 700, color: '#594534', mb: 1 }}>
      {t.stats.stat2Value}<Box component="span" sx={{ color: '#FF6B35' }}>+</Box>
    </Typography>
    <Typography sx={{ fontSize: { xs: '0.8125rem', sm: '0.875rem', md: '0.9375rem' }, color: '#594534', lineHeight: 1.6, maxWidth: '200px', mx: 'auto' }}>
      {t.stats.stat2Label}
    </Typography>
  </Box>

  {/* Stat 3 */}
  <Box
    sx={{
      flex: '1 1 0',
      minWidth: 0,
      textAlign: 'center',
      p: { xs: 2, sm: 4 },
    }}
  >
    <Typography sx={{ fontSize: { xs: '1.6rem', sm: '2.55rem', md: '2.975rem' }, fontWeight: 700, color: '#594534', mb: 1 }}>
      {t.stats.stat3Value}
    </Typography>
    <Typography sx={{ fontSize: { xs: '0.8rem', sm: '0.6rem', md: '0.8rem' }, fontWeight: 500, color: '#594534' }}>
      {t.stats.stat3Label}
    </Typography>
  </Box>
</Box>

        {/* CTA Button */}
        <Box sx={{ textAlign: 'center' }}>
          <Button
            component={Link}
            href="/contact"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              bgcolor: '#594534',
              color: 'white',
              px: { xs: 4, sm: 5 },
              py: { xs: 1.5, sm: 1.75 },
              borderRadius: '8px',
              '&:hover': { bgcolor: '#6d5442', transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' },
              transition: 'all 0.3s',
              fontSize: { xs: '0.9375rem', sm: '1rem' },
              textTransform: 'none',
              fontWeight: 500,
            }}
          >
                      <FontAwesomeIcon icon={faArrowLeft} style={{ fontSize: '16px' }} />

            <span>{t.stats.cta}</span>
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
