# 1. Use the official, highly optimized Nginx Alpine Linux image
FROM nginx:alpine

# 2. Remove the default Nginx placeholder website files
RUN rm -rf /usr/share/nginx/html/*

# 3. Copy your local HTML, CSS, and JS files into Nginx's public folder
COPY . /usr/share/nginx/html

# 4. Inform Docker that the container listens on the standard HTTP port
EXPOSE 80

# 5. Start Nginx in the foreground so the container stays alive
CMD ["nginx", "-g", "daemon off;"]
