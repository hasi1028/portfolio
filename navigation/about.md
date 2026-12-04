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
    document.addEventListener("DOMContentLoaded", function() {
        // 1. Make a connection to the HTML container defined in the HTML div
        var container = document.getElementById("grid_container");

        // 2. Define our http source and data rows for the Living in the World grid
        var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
        var living_in_the_world = [
            {"flag": "4/41/Flag_of_India.svg", "description": "India - Most of my family lives here and we visit every 2 years."},
            {"flag": "0/03/Flag_of_Italy.svg", "description": "Italy - It has the most beautiful architecture and tasty food."},
            {"flag": "9/9a/Flag_of_Spain.svg", "description": "Spain - One of my favorite places in Europe and such a gorgeous place."},
            {"flag": "b/ba/Flag_of_Germany.svg", "description": "Germany - Had amazing landscapes and museums."}
        ];

        // 3. Build grid items inside of our container for each row of data
        for (const location of living_in_the_world) {
            // Create a grid cell for each location
            var gridItem = document.createElement("div");
            gridItem.className = "ocs__grid-cell";

            // Add "img" HTML tag for the flag
            var img = document.createElement("img");
            img.className = "ocs__image-frame ocs__image-frame--thumbnail";
            img.src = http_source + location.flag;
            img.alt = location.flag + " Flag";

            // Add "p" HTML tag for the description
            var description = document.createElement("p");
            description.textContent = location.description;

            // Append img and description HTML tags to the grid item DIV
            gridItem.appendChild(img);
            gridItem.appendChild(description);

            // Append the grid item DIV to the container DIV
            container.appendChild(gridItem);
        }
    });
</script>

### My Education

- I have lived in San Diego my whole life. I never really moved around and have just lived in the same neighborhood for most my life.
- I did all my 5 years of Elementary school at Del Sur Elementary. I did TK there aswell.
- I completed all 3 years of middle school at Oak Valley Middle School.
- I am currently enrolled in Del Norte High School.
- I have been playing tennis for the last 3 years and am on the school team.

### Interesting Fact

I am allergic to Avocadoes. Everytime I eat them, my stomach hurts badly for the next couple hours.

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