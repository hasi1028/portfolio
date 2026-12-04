---
layout: post
title: About
permalink: /about/
comments: true
gallery_images:
  - baby.jpg.JPG
  - function.jpg.jpeg
  - functionn.jpg.JPG
  - indian.jpg.jpeg
  - kids.jpg.jpg
  - life.jpg.JPEG
  - omg.jpg.jpeg
  - parents.jpg.jpeg
  - party.jpg.jpeg
  - selfie.jpg.JPG
  - selfiee.jpg.jpeg
  - travel.jpg.JPEG

---

<!-- markdownlint-disable MD033 -->

## As a conversation Starter

Here are some places I have visited.

<comment>
Flags are made using Wikipedia images
</comment>

<!-- The OCS grid grammar styles the container; JavaScript uses its id to add locations. -->
<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>

<script>
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container"); // This container connects to the HTML div

    // 2. Define a JavaScript object for our http source and our data rows for the Living in the World grid
   var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
var living_in_the_world = [
    {"Flag": "4/41/Flag_of_India.svg", "Description": "India - Most of my family lives here and we visit every 2 years."},
    {"Flag": "0/03/Flag_of_Italy.svg", "Description": "Italy - It has the most beautiful architecture and tasty food."},
    {"Flag": "9/9a/Flag_of_Spain.svg", "Description": "Spain - One of my favorite places in urope and such a gorgeous place."},
    {"Flag": "b/ba/Flag_of_Germany.svg", "Description": "Germany - Had amazing landscapes and museums."}
];

   

    // 3a. The OCS card grid adjusts its columns to the available space.

    // 3b. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        // Create a grid cell for each location
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";
        // Add "img" HTML tag for the flag
        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag; // concatenate the source and flag
        img.alt = location.flag + " Flag"; // add alt text for accessibility

        // Add "p" HTML tag for the description
        var description = document.createElement("p");
        description.textContent = location.description; // extract the description

        // Add "p" HTML tag for the greeting
        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;  // extract the greeting

        // Append img and p HTML tags to the grid item DIV
        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        // Append the grid item DIV to the container DIV
        container.appendChild(gridItem);
    }
</script>

### My Education

- I have lived in San Diego my whole life. I never really moved around and have just lived in the same neighborhood for most my life.
- I did all my 5 years of Elementary school at Del Sur Elementary. I did TK there aswell.
- I completed all 3 years of middle school at Oak Valley Middle School.
- I am currently enrolled in Del Norte High School.
- I have been playing tennis for the last 3 years and am on the school team.

### Culture, Family, and Fun

Everything for me, as for many others, revolves around family and faith.

- I am Indian, and I speak Telugu
- Most of my family lives in India, though I still have relatives I meet that live in the U.S
- I love to spend lots of time with my family becuase they make me laugh 
- My favorite thing to do with my family is playing cards and going bowling
- We all also love to travel over breaks and see new places. We specifically love going to Europe.


<!-- Gallery of Pics -->
{% assign gallery_images = page.gallery_images %}
<div class="ocs__grid ocs__grid--gallery">
  {% for image in gallery_images %}
  <div class="ocs__grid-cell">
    <div class="ocs__image-frame ocs__image-frame--cover ocs__image-frame--thumbnail">
      <img src="{{ '/images/' | append: image | relative_url }}" alt="Image {{forloop.index}}">
    </div>
  </div>
  {% endfor %}
</div>