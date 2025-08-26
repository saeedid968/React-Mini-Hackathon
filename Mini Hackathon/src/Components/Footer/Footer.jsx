import React from "react";
import { Box, Container, Grid, Typography, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";

export default function Footer() {
  return (
    <Box
      component="footer"
      className="bg-gray-900 text-gray-300"
      sx={{ mt: 4, py: 6 }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Column 1 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="text-white mb-3">
              MyWebsite
            </Typography>
            <Typography variant="body2">
              A short description about your website or company.  
              Build modern and responsive apps with React.
            </Typography>
          </Grid>

          {/* Column 2 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="text-white mb-3">
              Quick Links
            </Typography>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Services</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </Grid>

          {/* Column 3 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="text-white mb-3">
              Resources
            </Typography>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Docs</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Support</a></li>
            </ul>
          </Grid>

          {/* Column 4 */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" className="text-white mb-3">
              Follow Us
            </Typography>
            <Box className="flex space-x-3" >
              <IconButton className="text-white hover:text-white">
                <Facebook />
              </IconButton>
              <IconButton className="text-gray-300 hover:text-white">
                <Twitter />
              </IconButton>
              <IconButton className="text-gray-300 hover:text-white">
                <Instagram />
              </IconButton>
              <IconButton className="text-gray-300 hover:text-white">
                <LinkedIn />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Section */}
        <Box className="border-t border-gray-700 mt-6 pt-4 text-center">
          <Typography variant="body2">
            © {new Date().getFullYear()} MyWebsite. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
