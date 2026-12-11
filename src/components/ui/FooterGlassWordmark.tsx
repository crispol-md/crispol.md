"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  CanvasTexture,
  Color,
  EquirectangularReflectionMapping,
  Group,
  HalfFloatType,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  NoToneMapping,
  OrthographicCamera,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Vector3,
  WebGLRenderTarget,
  WebGLRenderer,
  type Texture,
} from "three";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";

/* Embedded font data license:
Copyright @ 2004 by MAGENTA Ltd. All Rights Reserved.
MgOpen Helvetiker Bold typeface converted for Three.js TextGeometry.
*/
const typeface = {
  glyphs: {
    "0": { x_min: 51, x_max: 779, ha: 828, o: "m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 " },
    "1": { x_min: 197.609375, x_max: 628, ha: 828, o: "m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 " },
    "2": { x_min: 64, x_max: 764, ha: 828, o: "m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 " },
    "3": { x_min: 61, x_max: 767, ha: 828, o: "m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 " },
    "4": { x_min: 53, x_max: 775.21875, ha: 828, o: "m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 " },
    "5": { x_min: 59, x_max: 767, ha: 828, o: "m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 " },
    "6": { x_min: 57, x_max: 771, ha: 828, o: "m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 " },
    "7": { x_min: 65.28125, x_max: 762.5, ha: 828, o: "m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 " },
    "8": { x_min: 57, x_max: 770, ha: 828, o: "m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 " },
    "9": { x_min: 58, x_max: 769, ha: 828, o: "m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 " },
    S: { x_min: 0, x_max: 826, ha: 915, o: "m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 " },
    C: { x_min: 0, x_max: 970.828125, ha: 1043, o: "m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 " },
    I: { x_min: 41, x_max: 249, ha: 365, o: "m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 " },
    L: { x_min: 0, x_max: 704.171875, ha: 763, o: "m 704 0 l 0 0 l 0 1013 l 208 1013 l 208 186 l 704 186 l 704 0 " },
    O: { x_min: 0, x_max: 994, ha: 1094, o: "m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 131 883 0 733 q 497 1040 270 1040 q 860 883 721 1040 q 994 505 994 733 q 862 127 994 277 q 497 -29 723 -29 m 497 154 q 710 266 631 154 q 780 506 780 365 q 710 745 780 647 q 497 857 631 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 " },
    P: { x_min: 0, x_max: 771, ha: 838, o: "m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 " },
    R: { x_min: 0, x_max: 836.109375, ha: 947, o: "m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 " },
    r: { x_min: 0, x_max: 431.9375, ha: 513, o: "m 431 564 q 269 536 320 564 q 200 395 200 498 l 200 0 l 0 0 l 0 748 l 183 748 l 183 618 q 285 731 224 694 q 431 768 345 768 l 431 564 " },
    i: { x_min: 14, x_max: 214, ha: 326, o: "m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0 " },
    s: { x_min: 0, x_max: 681, ha: 775, o: "m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344 " },
    p: { x_min: 0, x_max: 722, ha: 824, o: "m 415 -26 q 287 4 346 -26 q 192 92 228 34 l 192 -298 l 0 -298 l 0 750 l 192 750 l 192 647 q 289 740 230 706 q 416 775 347 775 q 649 645 566 775 q 722 375 722 534 q 649 106 722 218 q 415 -26 564 -26 m 363 603 q 232 529 278 603 q 192 375 192 465 q 230 222 192 286 q 360 146 276 146 q 487 221 441 146 q 526 371 526 285 q 488 523 526 458 q 363 603 443 603 " },
    o: { x_min: 0, x_max: 764, ha: 871, o: "m 380 -26 q 105 86 211 -26 q 0 371 0 199 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 371 764 544 q 658 86 764 199 q 380 -26 552 -26 m 379 141 q 515 216 466 141 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 217 204 282 q 379 141 294 141 " },
    l: { x_min: 41, x_max: 240, ha: 363, o: "m 240 0 l 41 0 l 41 1013 l 240 1013 l 240 0 " },
    A: { x_min: 0, x_max: 966.671875, ha: 1069, o: "m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 " },
    B: { x_min: 0, x_max: 835, ha: 938, o: "m 674 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 765 630 797 686 q 674 547 734 575 m 438 621 q 538 646 495 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 438 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 " },
    D: { x_min: 0, x_max: 864, ha: 968, o: "m 400 1013 q 736 874 608 1013 q 864 523 864 735 q 717 146 864 293 q 340 0 570 0 l 0 0 l 0 1013 l 400 1013 m 398 837 l 206 837 l 206 182 l 372 182 q 584 276 507 182 q 657 504 657 365 q 594 727 657 632 q 398 837 522 837 " },
    E: { x_min: 0, x_max: 761.109375, ha: 824, o: "m 761 0 l 0 0 l 0 1013 l 734 1013 l 734 837 l 206 837 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 " },
    F: { x_min: 0, x_max: 706.953125, ha: 778, o: "m 706 837 l 206 837 l 206 606 l 645 606 l 645 431 l 206 431 l 206 0 l 0 0 l 0 1013 l 706 1013 l 706 837 " },
    G: { x_min: 0, x_max: 971, ha: 1057, o: "m 971 -1 l 829 -1 l 805 118 q 479 -29 670 -29 q 126 133 261 -29 q 0 509 0 286 q 130 884 0 737 q 493 1040 268 1040 q 790 948 659 1040 q 961 698 920 857 l 736 698 q 643 813 709 769 q 500 857 578 857 q 285 746 364 857 q 213 504 213 644 q 285 263 213 361 q 505 154 365 154 q 667 217 598 154 q 761 374 736 280 l 548 374 l 548 548 l 971 548 l 971 -1 " },
    H: { x_min: 0, x_max: 838, ha: 953, o: "m 838 0 l 628 0 l 628 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 628 635 l 628 1013 l 838 1013 l 838 0 " },
    M: { x_min: 0, x_max: 1019, ha: 1135, o: "m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 " },
    N: { x_min: 0, x_max: 833, ha: 949, o: "m 833 0 l 617 0 l 206 695 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 " },
    T: { x_min: 0, x_max: 809, ha: 894, o: "m 809 831 l 509 831 l 509 0 l 299 0 l 299 831 l 0 831 l 0 1013 l 809 1013 l 809 831 " },
    " ": { x_min: 0, x_max: 0, ha: 375 },
    ".": { x_min: 0, x_max: 206, ha: 303, o: "m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 " },
  },
  cssFontWeight: "bold",
  ascender: 1216,
  underlinePosition: -100,
  cssFontStyle: "normal",
  boundingBox: { yMin: -333, xMin: -162, yMax: 1216, xMax: 1681 },
  resolution: 1000,
  familyName: "Helvetiker",
  descender: -334,
  lineHeight: 1549,
  underlineThickness: 50,
};

const parsedFont = new FontLoader().parse(
  typeface as unknown as Parameters<FontLoader["parse"]>[0]
);

const expoOut = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export interface FooterGlassWordmarkProps {
  text: string;
  reduced: boolean;
  depth?: number;
  intensity?: number;
  opacity?: number;
  edge?: number;
  dark?: boolean;
  refractionImage?: string;
  refractionTargetRef?: RefObject<HTMLElement | null>;
  refractionOverlay?: string;
  tint?: string;
  blur?: number;
}

export function FooterGlassWordmark({
  text,
  reduced,
  depth = 0.3,
  intensity = 1,
  opacity = 0.22,
  edge = 0.85,
  dark = false,
  refractionImage,
  refractionTargetRef,
  refractionOverlay,
  tint = "#eee9df",
  blur = 14,
}: FooterGlassWordmarkProps) {
  const host = useRef<HTMLDivElement>(null);
  const refresh = useRef<() => void>(() => {});
  const optics = useRef({ opacity, edge, tint, blur, refractionOverlay });

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch {
      element.dataset.renderer = "fallback";
      return;
    }

    element.dataset.renderer = "webgl";
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isCoarse ? 1.5 : 1.75));
    renderer.setClearColor(0, 0);
    renderer.toneMapping = NoToneMapping;
    element.appendChild(renderer.domElement);
    renderer.domElement.setAttribute("aria-hidden", "true");

    const scene = new Scene();
    scene.background = new Color(dark ? "#4c4338" : "#e7dfcf");
    const camera = new PerspectiveCamera(28, 1, 0.1, 100);

    const material = new MeshPhysicalMaterial({
      color: "white",
      metalness: 0,
      roughness: 0.015,
      transmission: 1,
      thickness: 0.95,
      ior: 1.5,
      clearcoat: 0,
      envMapIntensity: 0.56,
      attenuationColor: "white",
      attenuationDistance: Infinity,
    });

    const group = new Group();
    const letters: Mesh<TextGeometry, MeshPhysicalMaterial>[] = [];
    let advance = 0;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const character of (text.trim() || "Crispol").slice(0, 12)) {
      const geometry = new TextGeometry(character, {
        font: parsedFont,
        size: 1,
        depth: Math.max(0.08, Math.min(depth, 0.6)),
        curveSegments: 14,
        bevelEnabled: true,
        bevelSegments: 6,
        bevelSize: 0.035,
        bevelThickness: 0.065,
      });
      geometry.computeBoundingBox();
      const box = geometry.boundingBox!;
      const size = box.getSize(new Vector3());
      minY = Math.min(minY, box.min.y);
      maxY = Math.max(maxY, box.max.y);
      const mesh = new Mesh(geometry, material);
      mesh.position.set(advance, 0, 0);
      advance += size.x + 0.045;
      letters.push(mesh);
      group.add(mesh);
    }

    const totalHeight = Math.max(1, maxY - minY);
    group.position.set(-advance / 2, -(minY + maxY) / 2 + 0.04, 0);
    const pivot = new Group();
    pivot.rotation.x = -0.055;
    pivot.add(group);
    scene.add(pivot);

    const renderTargetSamples = isCoarse ? 0 : 2;
    const colorTarget = new WebGLRenderTarget(1, 1, {
      type: HalfFloatType,
      samples: renderTargetSamples,
    });
    const maskTarget = new WebGLRenderTarget(1, 1, {
      samples: renderTargetSamples,
    });
    const maskMaterial = new MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
    });
    const composite = new Scene();
    const quadMaterial = new ShaderMaterial({
      uniforms: {
        color: { value: colorTarget.texture },
        mask: { value: maskTarget.texture },
      },
      vertexShader:
        "varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `uniform sampler2D color; uniform sampler2D mask; varying vec2 vUv;
void main(){gl_FragColor=vec4(texture2D(color,vUv).rgb,texture2D(mask,vUv).r);
#include <colorspace_fragment>
}`,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    const quad = new Mesh(new PlaneGeometry(2, 2), quadMaterial);
    composite.add(quad);
    const quadCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const black = new Color(0);

    let frame = 0;
    let animRaf = 0;
    let disposed = false;
    let inView = true;
    let photo: CanvasTexture | null = null;
    let original: Texture | null = null;
    let environment: WebGLRenderTarget | null = null;
    const pmrem = new PMREMGenerator(renderer);
    let photograph: HTMLImageElement | null = null;
    const backdrop = document.createElement("canvas");
    const ctx = backdrop.getContext("2d")!;

    let introActive = false;
    let introStart = 0;
    let targetRotX = -0.055;
    let targetRotY = 0;
    let tiltActive = false;
    let lastAnimTime = 0;

    function drawFrame() {
      if (disposed || !inView) return;
      renderer.setRenderTarget(colorTarget);
      renderer.render(scene, camera);
      const background = scene.background;
      scene.background = black;
      scene.overrideMaterial = maskMaterial;
      renderer.setRenderTarget(maskTarget);
      renderer.render(scene, camera);
      scene.background = background;
      scene.overrideMaterial = null;
      renderer.setRenderTarget(null);
      renderer.render(composite, quadCamera);
    }

    function render() {
      if (disposed || !inView || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        drawFrame();
      });
    }

    function stepAnimations(now: number) {
      animRaf = 0;
      if (disposed || !inView || document.hidden) {
        lastAnimTime = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - (lastAnimTime || now - 16.67)) / 1000));
      lastAnimTime = now;
      let needsAnotherFrame = false;

      if (introActive) {
        const elapsed = (now - introStart) / 1000;
        const duration = 1.4;
        const stagger = 0.065;
        let allDone = true;

        for (let i = 0; i < letters.length; i++) {
          const local = (elapsed - i * stagger) / duration;
          if (local <= 0) {
            letters[i].rotation.y = -0.27 * intensity;
            letters[i].rotation.x = 0.12 * intensity;
            letters[i].position.z = -0.5 * intensity;
            allDone = false;
          } else if (local < 1) {
            const ease = expoOut(local);
            letters[i].rotation.y = -0.27 * intensity * (1 - ease);
            letters[i].rotation.x = 0.12 * intensity * (1 - ease);
            letters[i].position.z = -0.5 * intensity * (1 - ease);
            allDone = false;
          } else {
            letters[i].rotation.y = 0;
            letters[i].rotation.x = 0;
            letters[i].position.z = 0;
          }
        }

        if (allDone) {
          introActive = false;
        } else {
          needsAnotherFrame = true;
        }
      }

      if (tiltActive) {
        const follow = 1 - Math.exp(-5.5 * dt);
        pivot.rotation.y += (targetRotY - pivot.rotation.y) * follow;
        pivot.rotation.x += (targetRotX - pivot.rotation.x) * follow;
        if (
          Math.abs(targetRotY - pivot.rotation.y) < 0.0008 &&
          Math.abs(targetRotX - pivot.rotation.x) < 0.0008
        ) {
          pivot.rotation.y = targetRotY;
          pivot.rotation.x = targetRotX;
          tiltActive = false;
        } else {
          needsAnotherFrame = true;
        }
      }

      drawFrame();

      if (needsAnotherFrame) {
        animRaf = requestAnimationFrame(stepAnimations);
      } else {
        lastAnimTime = 0;
      }
    }

    function wakeAnimations() {
      if (!disposed && inView && !document.hidden && !animRaf) {
        animRaf = requestAnimationFrame(stepAnimations);
      }
    }

    function sampleBackdrop() {
      if (!photograph || !photo) return;
      const box = element!.getBoundingClientRect();
      const target = refractionTargetRef?.current;
      const ground = (target ?? element!).getBoundingClientRect();
      const cover = Math.max(
        ground.width / photograph.naturalWidth,
        ground.height / photograph.naturalHeight
      );
      const rawPos = target ? getComputedStyle(target).backgroundPosition : "";
      const position =
        rawPos && rawPos !== "0% 0%" ? rawPos.split(" ") : ["50%", "48%"];
      const fraction = (value: string | undefined) =>
        value?.endsWith("%") ? parseFloat(value) / 100 : 0.5;
      backdrop.width = Math.max(1, Math.round(box.width * 1.5));
      backdrop.height = Math.max(1, Math.round(box.height * 1.5));
      ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
      ctx.drawImage(
        photograph,
        (ground.width - photograph.naturalWidth * cover) * fraction(position[0]) -
          box.x +
          ground.x,
        (ground.height - photograph.naturalHeight * cover) * fraction(position[1]) -
          box.y +
          ground.y,
        photograph.naturalWidth * cover,
        photograph.naturalHeight * cover
      );
      if (optics.current.refractionOverlay) {
        ctx.fillStyle = optics.current.refractionOverlay;
        ctx.fillRect(0, 0, box.width, box.height);
      }
      photo.needsUpdate = true;
    }

    refresh.current = () => {
      material.envMapIntensity = 0.3 + optics.current.edge * 0.5;
      material.color
        .set("white")
        .lerp(new Color(optics.current.tint), optics.current.opacity * 0.025);
      sampleBackdrop();
      render();
    };

    if (refractionImage) {
      new TextureLoader().load(
        refractionImage,
        (texture) => {
          if (disposed) {
            texture.dispose();
            return;
          }
          original = texture;
          photograph = texture.image as HTMLImageElement;
          texture.colorSpace = SRGBColorSpace;
          texture.mapping = EquirectangularReflectionMapping;
          environment = pmrem.fromEquirectangular(texture);
          scene.environment = environment.texture;
          photo = new CanvasTexture(backdrop);
          photo.colorSpace = SRGBColorSpace;
          scene.background = photo;
          sampleBackdrop();
          render();
        },
        undefined,
        render
      );
    }

    const resize = () => {
      const { width, height } = element.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      const dpr = renderer.getPixelRatio();
      colorTarget.setSize(Math.round(width * dpr), Math.round(height * dpr));
      maskTarget.setSize(Math.round(width * dpr), Math.round(height * dpr));
      camera.aspect = width / height;
      const tanHalfFov = Math.tan(MathUtils.degToRad(14));
      camera.position.set(
        0,
        0.035,
        Math.max(
          2.9,
          (totalHeight * 1.26) / (2 * tanHalfFov),
          advance / (2 * tanHalfFov * camera.aspect)
        ) *
          1.04 +
          depth +
          0.15
      );
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      sampleBackdrop();
      render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    const viewObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          render();
          if (introActive || tiltActive) wakeAnimations();
        }
      },
      { rootMargin: "150px 0px" }
    );
    viewObserver.observe(element);

    let introStarted = false;
    const visibility = new IntersectionObserver(
      (entries) => {
        if (introStarted || !entries.some((entry) => entry.isIntersecting)) return;
        introStarted = true;
        visibility.disconnect();
        if (reduced || intensity <= 0) return;
        introStart = performance.now();
        introActive = true;
        wakeAnimations();
      },
      { threshold: 0.12 }
    );
    visibility.observe(element);

    const move = (event: PointerEvent) => {
      if (reduced || event.pointerType !== "mouse") return;
      const box = element.getBoundingClientRect();
      targetRotY = ((event.clientX - box.x) / box.width - 0.5) * 0.18 * intensity;
      targetRotX = ((event.clientY - box.y) / box.height - 0.5) * 0.16 * intensity;
      tiltActive = true;
      wakeAnimations();
    };

    const leave = () => {
      if (reduced) return;
      targetRotY = 0;
      targetRotX = -0.055;
      tiltActive = true;
      wakeAnimations();
    };

    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(animRaf);
      observer.disconnect();
      viewObserver.disconnect();
      visibility.disconnect();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      letters.forEach((letter) => letter.geometry.dispose());
      material.dispose();
      photo?.dispose();
      original?.dispose();
      environment?.dispose();
      pmrem.dispose();
      colorTarget.dispose();
      maskTarget.dispose();
      maskMaterial.dispose();
      quad.geometry.dispose();
      quadMaterial.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      refresh.current = () => {};
    };
  }, [text, reduced, depth, intensity, dark, refractionImage, refractionTargetRef]);

  useEffect(() => {
    optics.current = { opacity, edge, tint, blur, refractionOverlay };
    refresh.current();
  }, [opacity, edge, tint, blur, refractionOverlay]);

  return (
    <div ref={host} className="g-wordmark-canvas" data-renderer="fallback" aria-hidden="true">
      <span className="g-wordmark-fallback">{text}</span>
    </div>
  );
}
